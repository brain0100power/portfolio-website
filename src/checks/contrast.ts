/** Proves that every palette in src/config/palette.ts is readable: at least 4.5:1 for all text. */
import { type Colours, palettes } from '../config/palette.ts';

const textPairs: [keyof Colours, keyof Colours][] = [
  ['text', 'page'],
  ['quiet', 'page'],
  ['accent', 'page'],
  ['accentHover', 'page'],
  ['text', 'wash'],
  ['text', 'washHover'],
  ['accent', 'wash'],
  ['accent', 'washHover'],
  ['onFill', 'fill'],
  ['onFill', 'fillHover'],
];

function luminance(colour: string): number {
  const hex = /^#([0-9a-f]{6})$/i.exec(colour)?.[1];
  if (!hex) throw new Error(`Write colours as #rrggbb, not '${colour}'`);
  const [r, g, b] = [0, 2, 4].map((at) => {
    const value = Number.parseInt(hex.slice(at, at + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (light + 0.05) / (dark + 0.05);
}

let failures = 0;
let lowest = Number.POSITIVE_INFINITY;
for (const [name, modes] of Object.entries(palettes)) {
  for (const [mode, colours] of Object.entries(modes)) {
    for (const [text, background] of textPairs) {
      const ratio = contrast(colours[text], colours[background]);
      lowest = Math.min(lowest, ratio);
      if (ratio < 4.5) {
        failures++;
        console.error(`${name}, ${mode}: ${text} on ${background} is only ${ratio.toFixed(2)}:1`);
      }
    }
  }
}
const count = Object.keys(palettes).length;
if (failures) process.exit(1);
console.log(`Contrast: ${count} palettes, light and dark, lowest text pair ${lowest.toFixed(2)}:1`);
