import {For, Index} from 'solid-js';
import type {EditorLayout} from '~/content/annotate';
import type {TokenKind} from '~/content/code';
import {editorThemes, type EditorTheme} from '~/content/themes';
import {heroThemeIds} from '../Hero/heroEditor';
import styles from './LayoutMock.module.css';

const codeBars: readonly (readonly (readonly [TokenKind, number])[])[] = [
  [
    ['keyword', 24],
    ['function', 40],
  ],
  [
    ['type', 14],
    ['string', 52],
  ],
  [
    ['property', 32],
    ['number', 14],
  ],
  [['comment', 58]],
];

const thumbnails = heroThemeIds.slice(0, 4);
const dockChips = [
  styles.chipTheme,
  styles.chip,
  styles.chipSmall,
  styles.chipSmall,
  styles.chip,
  styles.chip,
  styles.chipSmall,
];

export type LayoutMockProps = {
  layout: EditorLayout;
  instant: boolean;
  theme: EditorTheme;
  frame: string;
};

export function LayoutMock(props: LayoutMockProps) {
  return (
    <div
      class={styles.mock}
      data-layout={props.layout}
      data-instant={props.instant ? '' : undefined}
      aria-hidden="true"
      style={{
        '--mock-frame': props.frame,
        '--mock-background': props.theme.background,
      }}
    >
      <div class={styles.head}>
        <i class={styles.logo} />
        <i class={styles.word} />
        <i class={styles.export} />
        <i class={styles.sign} />
      </div>
      <div class={styles.body}>
        <div class={styles.canvas}>
          <div class={styles.frame}>
            <div class={styles.window}>
              <For each={codeBars}>
                {row => (
                  <span>
                    <For each={row}>
                      {([kind, width]) => (
                        <i
                          style={{
                            width: `${width}%`,
                            background: props.theme.syntax[kind],
                          }}
                        />
                      )}
                    </For>
                  </span>
                )}
              </For>
            </div>
          </div>
          <div class={styles.tools}>
            <i />
            <i />
            <i class={styles.wide} />
          </div>
        </div>
        <div class={styles.side}>
          <i class={styles.section} />
          <i class={styles.search} />
          <div class={styles.themes}>
            <For each={thumbnails}>
              {themeId => (
                <i
                  data-current={themeId === props.theme.id ? '' : undefined}
                  style={{background: editorThemes[themeId].frame}}
                />
              )}
            </For>
          </div>
          <Index each={Array.from({length: 4})}>
            {() => <i class={styles.row} />}
          </Index>
        </div>
        <div class={styles.dock}>
          <For each={dockChips}>{chip => <i class={chip} />}</For>
        </div>
      </div>
    </div>
  );
}
