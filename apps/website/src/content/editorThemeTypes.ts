import type {TokenKind} from './code';

export type EditorThemeId =
  | 'catppuccinLatte'
  | 'dracula'
  | 'fleetDark'
  | 'materialOcean'
  | 'nightOwlTheme'
  | 'nord'
  | 'poimandres'
  | 'tanstackDark'
  | 'tanstackLight'
  | 'tokyoNight'
  | 'vesper'
  | 'vsCodeDark2026'
  | 'xCodeLight';

export type EditorTheme = {
  readonly id: EditorThemeId;
  readonly name: string;
  readonly scheme: 'dark' | 'light';
  readonly background: string;
  readonly foreground: string;
  readonly accent: string;
  readonly frame: string;
  readonly syntax: Readonly<Record<TokenKind, string>>;
};
