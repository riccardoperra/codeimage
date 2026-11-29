import {createMemo, For, Index, Show} from 'solid-js';
import type {LineMark, LineMarks} from '~/content/code';
import styles from './CodeLines.module.css';
import {placementAt, type Scene, type SceneToken} from './scene';

export type CodeLinesProps = {
  scene: Scene;
  step: number;
  lineCount: number;
  marks?: LineMarks;
  lineNumbers?: boolean;
};

export function CodeLines(props: CodeLinesProps) {
  const lineSlots = createMemo(() =>
    Array.from({length: props.scene.lineCount}),
  );
  const markOf = (line: number): LineMark | undefined =>
    line < props.lineCount ? props.marks?.[line + 1] : undefined;
  const focusing = createMemo(() =>
    Object.values(props.marks ?? {}).includes('focus'),
  );

  const Token = (token: SceneToken) => {
    const placement = () => placementAt(token, props.step);
    const shown = () => token.placements[props.step] !== null;
    return (
      <span
        class={styles.token}
        data-kind={token.kind}
        data-shown={shown() ? '' : undefined}
        data-dimmed={
          focusing() && markOf(placement().line) !== 'focus' ? '' : undefined
        }
        style={{
          '--token-x': placement().column,
          '--token-y': placement().line,
        }}
      >
        {token.text}
      </span>
    );
  };

  return (
    <div class={styles.code}>
      <Index each={lineSlots()}>
        {(_, line) => (
          <span
            class={styles.band}
            data-mark={markOf(line)}
            style={{'--line': line}}
          />
        )}
      </Index>
      <Show when={props.lineNumbers}>
        <Index each={lineSlots()}>
          {(_, line) => (
            <span
              class={styles.lineNumber}
              data-shown={line < props.lineCount ? '' : undefined}
              style={{'--line': line}}
            >
              {line + 1}
            </span>
          )}
        </Index>
      </Show>
      <For each={props.scene.tokens}>{Token}</For>
    </div>
  );
}
