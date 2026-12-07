import {createComponent} from 'solid-js';
import {renderToString} from '@solidjs/web';
import {afterEach, expect, it, vi} from 'vitest';
import type {PresetData} from '@codeimage/store/presets/types';
import {createSignature} from '@codeimage/store/frame/model';
import {CopyCliConfigMenuItem} from './CopyCliConfigMenuItem';
import {toCliConfig} from './cliConfig';

const menu = vi.hoisted(() => ({
  select: async () => {},
  show: vi.fn(),
}));
vi.mock('@codeimage/locale', () => ({
  useI18n: () => [(key: string) => key],
}));
vi.mock('@ui/notifications', () => ({
  editorNotifications: {show: menu.show},
}));
vi.mock('@codeui/solid/dropdown-menu', () => ({
  DropdownMenuItem: (props: {
    onSelect: () => Promise<void>;
    children: string;
  }) => {
    menu.select = props.onSelect;
    return props.children;
  },
}));

afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

const data = {
  appVersion: '1.10.0',
  frame: {
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    padding: 64,
    radius: 8,
    visible: true,
    opacity: 100,
    signature: {...createSignature('@me'), style: 'card'},
  },
  terminal: {
    type: 'editor',
    surface: 'wash',
    showHeader: true,
    accentVisible: true,
    shadow: null,
    background: '#282a36',
    textColor: '#f8f8f2',
    showWatermark: true,
    showGlassReflection: false,
    opacity: 100,
    alternativeTheme: false,
    borderType: 'glass',
  },
  editor: {
    fontId: 'jetbrains-mono',
    fontWeight: 400,
    showLineNumbers: true,
    themeId: 'dracula',
    enableLigatures: true,
  },
} satisfies PresetData;

it('copies exactly toCliConfig output from the menu action shared by both editors', async () => {
  const writeText = vi.fn().mockResolvedValue(undefined);
  vi.stubGlobal('navigator', {clipboard: {writeText}});
  const html = renderToString(() =>
    createComponent(CopyCliConfigMenuItem, {data}),
  );
  expect(html).toContain('cliConfig.copy');
  await menu.select();
  expect(writeText).toHaveBeenCalledExactlyOnceWith(toCliConfig(data));
  expect(menu.show).toHaveBeenCalledExactlyOnceWith({
    description: 'cliConfig.copied',
    tone: 'success',
    duration: 2000,
    theme: 'page',
  });
});

it('reports a clipboard failure without success feedback', async () => {
  vi.stubGlobal('navigator', {
    clipboard: {writeText: vi.fn().mockRejectedValue(new Error('Denied'))},
  });
  renderToString(() => createComponent(CopyCliConfigMenuItem, {data}));
  await menu.select();
  expect(menu.show).toHaveBeenCalledExactlyOnceWith({
    description: 'cliConfig.copyError',
    tone: 'danger',
    theme: 'page',
  });
});
