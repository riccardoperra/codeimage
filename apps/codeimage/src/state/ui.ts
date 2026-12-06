import {provideAppState} from '@codeimage/store/index';
import {
  readLocalState,
  withLocalStorage,
} from '@codeimage/store/plugins/local-storage';
import {createPrefersDark} from '@solid-primitives/media';
import {createMemo} from 'solid-js';
import type {Store} from 'statebuilder';
import {defineStore, createPlugin} from 'statebuilder';
import type {ColourModeId} from '../theme/appearance';

type Theme = 'light' | 'dark';

export interface GlobalUiState {
  themeMode: ColourModeId;
  locale: string;
}

const initialState: GlobalUiState = {
  themeMode: 'dark',
  locale: 'en',
};

const withUiThemeModeListener = createPlugin.typed<Store<GlobalUiState>>()(
  store => {
    const dark = createPrefersDark();

    return {
      currentTheme: createMemo<Theme>(() => {
        const mode = store.get.themeMode;
        if (mode === 'system') return dark() ? 'dark' : 'light';
        return mode === 'light' ? 'light' : 'dark';
      }),
    };
  },
  {name: 'withUiThemeModeListener'},
);

export const $uiStore = defineStore(() =>
  readLocalState('@store/ui', initialState),
)
  .extend(withLocalStorage<GlobalUiState>('@store/ui'))
  .extend(withUiThemeModeListener)
  .extend(store => ({
    setLocale(locale: string): void {
      store.set(state => {
        state.locale = locale;
      });
    },
    setThemeMode(themeMode: GlobalUiState['themeMode']): void {
      store.set(state => {
        state.themeMode = themeMode;
      });
    },
    toggleThemeMode(): void {
      store.set(state => {
        state.themeMode = state.themeMode === 'light' ? 'dark' : 'light';
      });
    },
  }));

function createUiStore() {
  return provideAppState($uiStore);
}

let uiStore: ReturnType<typeof createUiStore> | undefined;

export function getUiStore() {
  return (uiStore ??= createUiStore());
}
