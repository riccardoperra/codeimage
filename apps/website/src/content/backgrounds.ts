import type {EditorTheme} from './themes';

export type BackgroundId =
  | 'theme'
  | 'sunset'
  | 'ocean'
  | 'mint'
  | 'peach'
  | 'blue'
  | 'graphite';

export type Background = {
  readonly id: BackgroundId;
  readonly name: string;
  readonly gradient: string | null;
};

export const backgrounds: Readonly<Record<BackgroundId, Background>> = {
  theme: {id: 'theme', name: 'Theme background', gradient: null},
  sunset: {
    id: 'sunset',
    name: 'Sunset',
    gradient: 'linear-gradient(135deg, #ff9a5a 0%, #ff5e8a 50%, #8a4dff 100%)',
  },
  ocean: {
    id: 'ocean',
    name: 'Ocean',
    gradient: 'linear-gradient(135deg, #2bd2ff 0%, #2b7bff 55%, #4a2bff 100%)',
  },
  mint: {
    id: 'mint',
    name: 'Mint',
    gradient: 'linear-gradient(135deg, #b6f492 0%, #338b93 100%)',
  },
  peach: {
    id: 'peach',
    name: 'Peach',
    gradient: 'linear-gradient(135deg, #ffd3a5 0%, #fd6585 100%)',
  },
  blue: {
    id: 'blue',
    name: 'CodeImage blue',
    gradient: 'linear-gradient(135deg, #3b94ff 0%, #0066cc 100%)',
  },
  graphite: {
    id: 'graphite',
    name: 'Graphite',
    gradient: 'linear-gradient(140deg, #3a3a3e 0%, #1b1b1e 100%)',
  },
};

export function backgroundFill(id: BackgroundId, theme: EditorTheme): string {
  return backgrounds[id].gradient ?? theme.frame;
}
