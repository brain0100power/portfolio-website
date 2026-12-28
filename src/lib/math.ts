/** LaTeX to MathML at build time, so the browser needs no script for formulas. */
import temml from 'temml';

interface MathNode {
  type?: string;
  text?: string;
  children?: MathNode[];
  classes?: string[];
  setAttribute(name: string, value: string): void;
  toMarkup(): string;
}
type NodeClass = new (type: string, children: MathNode[]) => MathNode;

const isPrime = (node: MathNode | undefined): boolean => Boolean(node?.classes?.includes('tml-prime'));

const isIntegral = (node: MathNode): boolean => /^[\u222b-\u2233]$/.test(node.children?.[0]?.text ?? '');

/**
 * Corrections of Temml's tree for the browsers. Edge and Safari set a prime that is written as a
 * superscript far too high; the prime character of a maths font already sits at the right height,
 * so it goes next to its letter instead.
 */
function adjust(node: MathNode): MathNode {
  if (!node.children) return node;
  node.children = node.children.map(adjust);
  // The invisible "apply function" sign gets no space of its own; Firefox would add some.
  if (node.type === 'mo' && node.children[0]?.text === '\u2061') {
    node.setAttribute('lspace', '0em');
    node.setAttribute('rspace', '0em');
  }
  if (isPrime(node)) {
    // The font has no triple or quadruple prime: build them from single ones.
    for (const child of node.children) {
      if (child.text === '‴') child.text = '′′′';
      if (child.text === '⁗') child.text = '′′′′';
    }
  }
  const Node = node.constructor as unknown as NodeClass;
  const base = node.children[0];
  // Edge and Firefox leave a wide gap after an integral with a lower limit; math.css narrows it.
  if ((node.type === 'msub' || node.type === 'msubsup') && base?.type === 'mo' && isIntegral(base)) {
    node.setAttribute('class', 'integral');
    return node;
  }
  if (node.type !== 'msup' && node.type !== 'msubsup') return node;

  const sup = node.children.at(-1);
  if (!base || !sup) return node;
  // In x'^2 the exponent starts with the prime. Primes further on, as in e^{f'}, belong to the exponent.
  const parts = isPrime(sup) ? [sup] : sup.type === 'mrow' ? (sup.children ?? []) : [];
  let count = 0;
  while (isPrime(parts[count])) count++;
  if (!count) return node;

  const primes = parts.slice(0, count);
  const rest = parts.slice(count);
  const primed = new Node('mrow', [base, ...primes]);
  const sub = node.type === 'msubsup' ? node.children[1] : undefined;
  if (!rest.length) return sub ? new Node('msub', [primed, sub]) : primed;
  const exponent = rest.length === 1 && rest[0] ? rest[0] : new Node('mrow', rest);
  node.children = sub ? [primed, sub, exponent] : [primed, exponent];
  return node;
}

export function toMathML(tex: string, display: boolean): string {
  // Numbering is done by equationHtml(); these commands would need a script or stylesheet of Temml.
  const unsupported = /\\(eqref|ref|label|tag)\b/.exec(tex);
  if (unsupported) {
    throw new Error(
      unsupported[1] === 'tag'
        ? 'Use one \\tag{…} per formula, only in a formula between $$ … $$'
        : `\\${unsupported[1]} is not supported; write a Markdown link such as [(1)](#eq-1)`,
    );
  }
  const tree = temml.__renderToMathMLTree(tex, {
    displayMode: display,
    throwOnError: true,
    strict: false,
    annotate: false,
  }) as MathNode;
  return adjust(tree).toMarkup();
}

/** A formula on its own line; `\tag{1}` gives it a number and the address #eq-1. */
export function equationHtml(tex: string): { html: string; tag: string | undefined } {
  const found = /\\tag\s*\{([A-Za-z0-9.-]+)\}/.exec(tex);
  const tag = found?.[1];
  const math = toMathML(found ? tex.replace(found[0], '') : tex, true);
  const rows = /\\begin\{(aligned|alignedat|gathered|split)\}/.test(tex);
  const name = tag ? `Formula ${tag}` : rows ? 'Derivation' : 'Formula';
  const scroll = `<div class="scroll" data-label="${name}, scrolls sideways">${math}</div>`;
  const html = tag
    ? `<div class="equation numbered" id="eq-${tag}">${scroll}<span class="number">(${tag})</span></div>`
    : `<div class="equation">${scroll}</div>`;
  return { html, tag };
}
