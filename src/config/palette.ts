/**
 * The colours of the whole site.
 *
 * To change them, set `active` to another palette, or edit the values of a palette.
 * `npm run check` fails if a combination becomes hard to read.
 */
const active: keyof typeof palettes = 'ink';

export interface Colours {
  /** Page background */
  page: string;
  /** Main text */
  text: string;
  /** Secondary text: years, notes, captions */
  quiet: string;
  /** Links, lines in diagrams, focus outline */
  accent: string;
  accentHover: string;
  /** Strong areas: formulas, contact, current page number */
  fill: string;
  fillHover: string;
  /** Text on strong areas */
  onFill: string;
  /** Pale areas: behind pictures and diagrams */
  wash: string;
  washHover: string;
}

export const palettes = {
  /** Royal blue, the ink of German school fountain pens */
  ink: {
    light: {
      page: '#ffffff', text: '#15171f', quiet: '#555a6b',
      accent: '#1b36b5', accentHover: '#14288a',
      fill: '#1b36b5', fillHover: '#14288a', onFill: '#ffffff',
      wash: '#e4eafc', washHover: '#d0daf9',
    },
    dark: {
      page: '#11131b', text: '#e8eaf2', quiet: '#a2a8bb',
      accent: '#a3b4ff', accentHover: '#c4cfff',
      fill: '#2440c4', fillHover: '#2f4ddb', onFill: '#ffffff',
      wash: '#1d2440', washHover: '#273054',
    },
  },
  petrol: {
    light: {
      page: '#ffffff', text: '#131a1c', quiet: '#536065',
      accent: '#0b5a6b', accentHover: '#074350',
      fill: '#0b5a6b', fillHover: '#074350', onFill: '#ffffff',
      wash: '#ddf0f4', washHover: '#c6e5ec',
    },
    dark: {
      page: '#0f1618', text: '#e6eef0', quiet: '#9fb0b5',
      accent: '#7fd3e6', accentHover: '#b0e6f2',
      fill: '#0f6579', fillHover: '#14778e', onFill: '#ffffff',
      wash: '#17303a', washHover: '#1f3f4b',
    },
  },
  plum: {
    light: {
      page: '#ffffff', text: '#1b161d', quiet: '#625867',
      accent: '#7a1f6b', accentHover: '#5a154f',
      fill: '#7a1f6b', fillHover: '#5a154f', onFill: '#ffffff',
      wash: '#f7e6f3', washHover: '#efd2e9',
    },
    dark: {
      page: '#17121a', text: '#f0e9f1', quiet: '#b3a6b6',
      accent: '#eba3dc', accentHover: '#f5c6ec',
      fill: '#8a2a7a', fillHover: '#a03690', onFill: '#ffffff',
      wash: '#33203a', washHover: '#432b4c',
    },
  },
  red: {
    light: {
      page: '#ffffff', text: '#1d1615', quiet: '#665a58',
      accent: '#b3261e', accentHover: '#8a1a14',
      fill: '#b3261e', fillHover: '#8a1a14', onFill: '#ffffff',
      wash: '#fde8e4', washHover: '#f9d4cd',
    },
    dark: {
      page: '#181211', text: '#f3eae8', quiet: '#b8a7a4',
      accent: '#ffa79b', accentHover: '#ffc8c0',
      fill: '#b02c22', fillHover: '#c5382d', onFill: '#ffffff',
      wash: '#3a201c', washHover: '#4c2b26',
    },
  },
} satisfies Record<string, { light: Colours; dark: Colours }>;

export const palette: { light: Colours; dark: Colours } = palettes[active];
