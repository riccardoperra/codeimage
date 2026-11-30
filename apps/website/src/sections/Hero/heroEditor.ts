import {onCleanup} from 'solid-js';
import {createStore, produce} from 'solid-js/store';
import type {BackgroundId} from '~/content/backgrounds';
import type {WindowStyle} from '~/content/code';
import type {SocialSizeId} from '~/content/sizes';
import type {EditorThemeId} from '~/content/themes';
import {cssDuration} from '~/core/cssTokens';
import {prefersReducedMotion} from '~/core/inputModality';

export type HeroSize = 'auto' | Exclude<SocialSizeId, 'og'>;

export type HeroControls = {
  theme: EditorThemeId;
  background: BackgroundId;
  windowStyle: WindowStyle;
  size: HeroSize;
};

export type HeroControl = keyof HeroControls;

export type PlayPhase = 'idle' | 'forward' | 'hold' | 'back';

export type HeroEditorState = {
  committed: HeroControls;
  preview: Partial<HeroControls>;
  play: PlayPhase;
};

export type HeroEditor = {
  readonly state: HeroEditorState;
  shown<K extends HeroControl>(control: K): HeroControls[K];
  preview<K extends HeroControl>(control: K, value: HeroControls[K]): void;
  commit<K extends HeroControl>(control: K, value: HeroControls[K]): void;
  restore(control?: HeroControl): void;
  step(): 0 | 1;
  togglePlay(): void;
  autoplay(visible: boolean): void;
  release(): void;
};

export const heroThemeIds: readonly EditorThemeId[] = [
  'fleetDark',
  'vsCodeDark2026',
  'vsCodeLight2026',
  'dracula',
  'nightOwlTheme',
  'synthwave84',
];

export const heroBackgroundIds: readonly BackgroundId[] = [
  'theme',
  'sunset',
  'ocean',
  'mint',
  'peach',
  'blue',
  'graphite',
];

export const heroWindowStyles: readonly WindowStyle[] = [
  'card',
  'editor',
  'terminal',
];

export const heroSizes: readonly HeroSize[] = [
  'auto',
  'x',
  'linkedin',
  'square',
];

export const initialHeroControls: HeroControls = {
  theme: 'fleetDark',
  background: 'theme',
  windowStyle: 'editor',
  size: 'auto',
};

const holdStep = 1800;
const idleStep = 1600;

const morphDuration = () =>
  prefersReducedMotion()
    ? cssDuration('--cui-motion-duration-panel')
    : cssDuration('--ci-morph-duration');

const playback: Readonly<
  Record<PlayPhase, {next: PlayPhase; wait: () => number} | null>
> = {
  idle: null,
  forward: {next: 'hold', wait: morphDuration},
  hold: {next: 'back', wait: () => holdStep},
  back: {next: 'idle', wait: morphDuration},
};

export function createHeroEditor(
  initial: HeroControls = initialHeroControls,
): HeroEditor {
  const [state, setState] = createStore<HeroEditorState>({
    committed: {...initial},
    preview: {},
    play: 'idle',
  });
  let timer: ReturnType<typeof setTimeout> | undefined;
  let looping = false;
  let visible = false;
  let released = false;
  let userControlled = false;
  onCleanup(() => clearTimeout(timer));

  const enter = (phase: PlayPhase) => {
    clearTimeout(timer);
    setState('play', phase);
    const then = playback[phase];
    if (then) timer = setTimeout(() => enter(then.next), then.wait());
    else if (looping) timer = setTimeout(() => enter('forward'), idleStep);
  };

  const sync = () => {
    const next =
      visible && released && !userControlled && !prefersReducedMotion();
    if (next === looping) return;
    looping = next;
    if (state.play !== 'idle') return;
    if (looping) enter('forward');
    else clearTimeout(timer);
  };

  return {
    state,
    shown: control => state.preview[control] ?? state.committed[control],
    preview: (control, value) =>
      setState(
        produce(draft => {
          draft.preview[control] = value;
        }),
      ),
    commit: (control, value) =>
      setState(
        produce(draft => {
          draft.committed[control] = value;
          delete draft.preview[control];
        }),
      ),
    restore: control =>
      setState(
        produce(draft => {
          if (control) delete draft.preview[control];
          else draft.preview = {};
        }),
      ),
    step: () => (state.play === 'forward' || state.play === 'hold' ? 1 : 0),
    togglePlay: () => {
      userControlled = true;
      looping = false;
      enter(
        state.play === 'idle' || state.play === 'back' ? 'forward' : 'back',
      );
    },
    autoplay: inView => {
      visible = inView;
      sync();
    },
    release: () => {
      released = true;
      sync();
    },
  };
}
