import type {TokenKind} from './code';

export type EditorThemeId =
  | 'dracula'
  | 'fleetDark'
  | 'githubLight'
  | 'materialOcean'
  | 'nightOwlTheme'
  | 'poimandres'
  | 'synthwave84'
  | 'terracottaDark'
  | 'terracottaLight'
  | 'vesper'
  | 'vsCodeDark2026'
  | 'vsCodeLight2026'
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
