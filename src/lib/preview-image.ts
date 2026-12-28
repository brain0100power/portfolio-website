/** The picture that chats and social networks show for a shared link; made by `npm run preview-image`. */
import { createHash } from 'node:crypto';
import { palette } from '../config/palette.ts';
import { site } from '../config/site.ts';

export const previewSize = { width: 1200, height: 630 };

const { fill, onFill } = palette.light;
const parts = [site.name, site.degree, site.country, fill, onFill];

/** Changes with the name, the degree or the colours, so an outdated picture is noticed and never cached. */
export const previewPath = `/preview-${createHash('sha256').update(parts.join('|')).digest('hex').slice(0, 8)}.png`;

export const previewHtml = (fontUrl: string): string => `<!doctype html><style>
@font-face{font-family:Besley;src:url('${fontUrl}');font-weight:400 900}
body{margin:0;box-sizing:border-box;width:1200px;height:630px;padding:72px 80px;display:flex;flex-direction:column;justify-content:flex-end;background:${fill};color:${onFill};font-family:Besley}
b{font-size:148px;font-weight:700;line-height:1.1;letter-spacing:-.035em}
span{margin-top:20px;font-size:44px}
</style><b>${site.name}</b><span>${site.degree}, ${site.country}</span>`;
