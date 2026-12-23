// Screenshots through the installed Edge, using only Node built-ins.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';

const { values: o, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    out: { type: 'string', default: 'screenshots' },
    name: { type: 'string', default: 'shot' },
    sizes: { type: 'string', default: '1440x900,390x844' },
    wait: { type: 'string', default: '900' },
    full: { type: 'boolean', default: false },
    reduced: { type: 'boolean', default: false },
    nojs: { type: 'boolean', default: false },
    eval: { type: 'string' },
    hover: { type: 'string' },
    frames: { type: 'string' },
    help: { type: 'boolean', default: false },
  },
});
if (o.help || !positionals.length) {
  console.log(`node tools/screenshot.mjs <file-or-url> [options]
  --out <dir>      output folder (default: screenshots)
  --name <prefix>  file name prefix
  --sizes <list>   WIDTHxHEIGHT[@scale], comma separated, e.g. 390x844,1920x1080@2
  --wait <ms>      wait after load (default 900)
  --full           capture the whole page
  --reduced        emulate prefers-reduced-motion
  --nojs           disable page JavaScript
  --eval <js>      run in the page before capture; its result is printed
  --hover <x,y>    move the mouse there before capture
  --frames <n,ms>  capture n frames, ms apart (after --eval and --hover)
Prints horizontal overflow and page errors for every size.`);
  process.exit(o.help ? 0 : 1);
}

const edge = [
  process.env.EDGE_PATH,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
].find((p) => p && fs.existsSync(p));
if (!edge) throw new Error('Edge not found; set EDGE_PATH');

const url = /^(https?|file):/.test(positionals[0])
  ? positionals[0]
  : pathToFileURL(path.resolve(positionals[0])).href;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-edge-'));
// Port 0 lets Edge pick a free port, so parallel runs do not collide.
const proc = spawn(edge, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`,
  '--no-first-run', '--hide-scrollbars', '--disable-extensions', '--disable-sync',
  '--disable-background-networking', '--disable-component-update', '--disable-default-apps', '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
const closed = new Promise((r) => proc.on('exit', r));

let ws;
try {
  let page;
  for (let i = 0; i < 80 && !page; i++) {
    await sleep(125);
    try {
      const port = fs.readFileSync(path.join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0];
      page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page');
    } catch { /* not ready yet */ }
  }
  if (!page) throw new Error('Edge did not start');
  ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });

  let id = 0;
  let loaded = () => {};
  const pending = new Map();
  let errors = [];
  ws.onmessage = ({ data }) => {
    const m = JSON.parse(data);
    if (m.id) {
      const { resolve, reject } = pending.get(m.id);
      pending.delete(m.id);
      if (m.error) reject(new Error(m.error.message)); else resolve(m.result);
    } else if (m.method === 'Page.loadEventFired') loaded();
    else if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text);
    else if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') errors.push(`${m.params.entry.text} ${m.params.entry.url ?? ''}`);
  };
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    pending.set(++id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
  const evaluate = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
    return r.result.value;
  };

  await Promise.all(['Page.enable', 'Runtime.enable', 'Log.enable'].map((m) => send(m)));
  if (o.reduced) await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  if (o.nojs) await send('Emulation.setScriptExecutionDisabled', { value: true });
  fs.mkdirSync(o.out, { recursive: true });

  for (const size of o.sizes.split(',')) {
    const match = /^(\d+)x(\d+)(?:@([\d.]+))?$/.exec(size.trim());
    if (!match) throw new Error(`Bad size: ${size}`);
    const [width, height, scale] = [Number(match[1]), Number(match[2]), Number(match[3] ?? 1)];
    errors = [];
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: scale, mobile: width < 700 });
    const load = new Promise((r) => { loaded = r; });
    await send('Page.navigate', { url });
    await Promise.race([load, sleep(15000)]);
    await sleep(Number(o.wait));
    if (o.eval) console.log('eval:', JSON.stringify(await evaluate(o.eval)));
    if (o.hover) {
      const [x, y] = o.hover.split(',').map(Number);
      await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
      if (!o.frames) await sleep(400);
    }
    const [count, gap] = o.frames ? o.frames.split(',').map(Number) : [1, 0];
    for (let i = 0; i < count; i++) {
      const { data } = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: o.full });
      const suffix = o.frames ? `-f${String(i).padStart(2, '0')}` : '';
      const file = path.join(o.out, `${o.name}-${width}x${height}${scale === 1 ? '' : `@${scale}`}${suffix}.png`);
      fs.writeFileSync(file, Buffer.from(data, 'base64'));
      console.log(file);
      if (gap) await sleep(gap);
    }
    const overflow = o.nojs ? 'not measured' : `${await evaluate(`document.documentElement.scrollWidth - ${width}`)}px`;
    console.log(`  overflow: ${overflow}, errors: ${errors.length ? errors.join(' | ') : 'none'}`);
  }
  await send('Browser.close').catch(() => {});
} finally {
  ws?.close();
  await Promise.race([closed, sleep(3000)]);
  proc.kill();
  await sleep(200);
  try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch { /* temp folder, harmless */ }
}
