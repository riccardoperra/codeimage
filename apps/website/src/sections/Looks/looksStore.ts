import {createStore, produce} from 'solid-js/store';
import type {Border, Surface, WindowStyle} from '~/content/code';
import type {EditorThemeId} from '~/content/themes';

export type LooksControls = {
  theme: EditorThemeId;
  windowStyle: WindowStyle;
  surface: Surface;
  border: Border;
};

export type LooksControl = keyof LooksControls;

export type LooksState = {
  committed: LooksControls;
  preview: Partial<LooksControls>;
};

export type Looks = {
  readonly state: LooksState;
  shown<K extends LooksControl>(control: K): LooksControls[K];
  preview<K extends LooksControl>(control: K, value: LooksControls[K]): void;
  commit<K extends LooksControl>(control: K, value: LooksControls[K]): void;
  restore(control: LooksControl): void;
};

export const initialLooks: LooksControls = {
  theme: 'dracula',
  windowStyle: 'card',
  surface: 'solid',
  border: 'hairline',
};

export function createLooks(initial: LooksControls = initialLooks): Looks {
  const [state, setState] = createStore<LooksState>({
    committed: {...initial},
    preview: {},
  });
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
          delete draft.preview[control];
        }),
      ),
  };
}
