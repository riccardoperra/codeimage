import {For, type JSX} from 'solid-js';
import shared from '~/components/CodeWindow/codeLine.module.css';
import {
  codeInset,
  gutterWidth,
  lineHeight,
  windowChrome,
} from '~/components/CodeWindow/metrics';
import {themeVars} from '~/components/CodeWindow/theme';
import {backgroundFill} from '~/content/backgrounds';
import type {HeaderMode} from '~/content/animate';
import {editorThemes} from '~/content/themes';
import type {Posed} from './codeMotion';
import type {FilmView} from './filmView';
import styles from './SceneFrame.module.css';
import {animated, type AnimatedProps} from './view';

type SceneFrameProps = {
  film: FilmView;
  step: number;
  header: HeaderMode;
  moving: boolean;
};

const tokenClass = `${shared.token} ${styles.token}`;
const bandClass = `${shared.band} ${styles.band}`;
const lineNumberClass = `${shared.lineNumber} ${styles.lineNumber}`;

export function SceneFrame(props: SceneFrameProps) {
  const theme = editorThemes.fleetDark;
  const chrome = windowChrome.editor;
  const code = () => props.film.code;
  const geometry = () => props.film.geometry;
  const pose = <T,>(
    view: Posed<T>,
    own: string,
    style: (value: T) => JSX.CSSProperties,
  ): AnimatedProps =>
    animated(props.moving ? view : undefined, own, style(view.at[props.step]));
  const layer = (mode: HeaderMode, own: string) =>
    animated(
      props.moving ? props.film.panel.header[mode] : undefined,
      props.header === mode ? own : `${own} ${styles.hidden}`,
    );

  return (
    <div
      class={styles.frame}
      style={{
        ...themeVars(theme),
        background: backgroundFill('theme', theme),
        '--frame-width': geometry().frame.width,
        '--frame-height': geometry().frame.height,
        '--columns': geometry().max.columns,
        '--rows': geometry().max.rows,
        '--line-height': lineHeight,
        '--bar-height': `${chrome.bar}em`,
        '--code-top': `${chrome.codeTop}em`,
        '--code-bottom': `${chrome.codeBottom}em`,
        '--code-inset': `${codeInset}em`,
        '--gutter-width': `${gutterWidth}em`,
        '--tab-chars': Math.max(...code().names.map(view => view.name.length)),
      }}
    >
      <div {...pose(code().box, styles.box, translate => ({translate}))}>
        <div {...pose(code().shade, styles.shade, scale => ({scale}))} />
        <div {...pose(code().body, styles.body, clip => ({'clip-path': clip}))}>
          <div class={styles.bar}>
            <div {...layer('tab', styles.header)}>
              <span class={`${styles.tab} ${styles.active}`}>
                <i class={styles.tabIcon} />
                <span class={styles.names}>
                  <For each={code().names}>
                    {name => (
                      <span
                        {...pose(name, styles.name, opacity => ({opacity}))}
                      >
                        {name.name}
                      </span>
                    )}
                  </For>
                </span>
              </span>
            </div>
            <div {...layer('tabs', styles.header)}>
              <span
                {...pose(code().tabOn, styles.tabOn, translate => ({
                  translate,
                }))}
              />
              <For each={code().names}>
                {name => (
                  <span class={styles.tab}>
                    <i class={styles.tabIcon} />
                    {name.name}
                  </span>
                )}
              </For>
            </div>
          </div>
          <For each={code().bands}>
            {band => (
              <span
                {...pose(band, bandClass, opacity => ({
                  opacity,
                  '--line': band.line,
                }))}
                data-mark={band.mark}
              />
            )}
          </For>
          <For each={code().lines}>
            {line => (
              <span
                {...pose(line, lineNumberClass, opacity => ({
                  opacity,
                  '--line': line.line,
                }))}
              >
                {line.line + 1}
              </span>
            )}
          </For>
          <For each={code().tokens}>
            {token => (
              <span
                {...pose(token, tokenClass, value => value)}
                data-kind={token.kind}
              >
                {token.text}
              </span>
            )}
          </For>
        </div>
      </div>
    </div>
  );
}
