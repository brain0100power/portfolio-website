/** Reads the list of characters a WOFF2 font can draw, using only Node built-ins. */
import { readFileSync } from 'node:fs';
import { brotliDecompressSync } from 'node:zlib';

// Table order of the WOFF2 specification; only the positions of these matter here.
const KNOWN_TAGS = [
  'cmap',
  'head',
  'hhea',
  'hmtx',
  'maxp',
  'name',
  'OS/2',
  'post',
  'cvt ',
  'fpgm',
  'glyf',
  'loca',
  'prep',
  'CFF ',
  'VORG',
  'EBDT',
  'EBLC',
  'gasp',
  'hdmx',
  'kern',
  'LTSH',
  'PCLT',
  'VDMX',
  'vhea',
  'vmtx',
  'BASE',
  'GDEF',
  'GPOS',
  'GSUB',
  'EBSC',
  'JSTF',
  'MATH',
  'CBDT',
  'CBLC',
  'COLR',
  'CPAL',
  'SVG ',
  'sbix',
  'acnt',
  'avar',
  'bdat',
  'bloc',
  'bsln',
  'cvar',
  'fdsc',
  'feat',
  'fmtx',
  'fvar',
  'gvar',
  'hsty',
  'just',
  'lcar',
  'mort',
  'morx',
  'opbd',
  'prop',
  'trak',
  'Zapf',
  'Silf',
  'Glat',
  'Gloc',
  'Feat',
  'Sill',
];

function cmapTable(woff2: Buffer): Buffer {
  if (woff2.toString('latin1', 0, 4) !== 'wOF2') throw new Error('Not a WOFF2 font');
  const numTables = woff2.readUInt16BE(12);
  const compressedLength = woff2.readUInt32BE(20);
  let at = 48;

  const readBase128 = (): number => {
    let value = 0;
    for (let i = 0; i < 5; i++) {
      const byte = woff2.readUInt8(at++);
      value = value * 128 + (byte & 0x7f);
      if (!(byte & 0x80)) return value;
    }
    throw new Error('Damaged WOFF2 table directory');
  };

  let offset = 0;
  let cmap: { offset: number; length: number } | undefined;
  for (let i = 0; i < numTables; i++) {
    const flags = woff2.readUInt8(at++);
    const index = flags & 0x3f;
    let tag = KNOWN_TAGS[index];
    if (index === 0x3f) {
      tag = woff2.toString('latin1', at, at + 4);
      at += 4;
    }
    const originalLength = readBase128();
    const version = flags >> 6;
    // glyf and loca are transformed unless the version is 3; all others only if it is not 0.
    const transformed = tag === 'glyf' || tag === 'loca' ? version !== 3 : version !== 0;
    const length = transformed ? readBase128() : originalLength;
    if (tag === 'cmap') cmap = { offset, length };
    offset += length;
  }
  if (!cmap) throw new Error('The font has no cmap table');
  const data = brotliDecompressSync(woff2.subarray(at, at + compressedLength));
  return data.subarray(cmap.offset, cmap.offset + cmap.length);
}

export function fontCharacters(file: string | URL): Set<number> {
  const cmap = cmapTable(readFileSync(file));
  const characters = new Set<number>();
  for (let i = 0; i < cmap.readUInt16BE(2); i++) {
    const table = cmap.readUInt32BE(4 + i * 8 + 4);
    const format = cmap.readUInt16BE(table);
    if (format === 4) {
      const segments = cmap.readUInt16BE(table + 6) / 2;
      const ends = table + 14;
      const starts = ends + segments * 2 + 2;
      const deltas = starts + segments * 2;
      const rangeOffsets = deltas + segments * 2;
      for (let s = 0; s < segments; s++) {
        const rangeOffset = cmap.readUInt16BE(rangeOffsets + s * 2);
        for (let c = cmap.readUInt16BE(starts + s * 2); c <= cmap.readUInt16BE(ends + s * 2); c++) {
          if (c === 0xffff) break;
          const glyph = rangeOffset
            ? cmap.readUInt16BE(rangeOffsets + s * 2 + rangeOffset + (c - cmap.readUInt16BE(starts + s * 2)) * 2)
            : (c + cmap.readUInt16BE(deltas + s * 2)) & 0xffff;
          if (glyph) characters.add(c);
        }
      }
    } else if (format === 12) {
      for (let g = 0; g < cmap.readUInt32BE(table + 12); g++) {
        const group = table + 16 + g * 12;
        for (let c = cmap.readUInt32BE(group); c <= cmap.readUInt32BE(group + 4); c++) characters.add(c);
      }
    }
  }
  return characters;
}
