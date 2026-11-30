import {createMemo, For, Index, Show} from 'solid-js';
import type {BandMark, BandMarks} from '~/content/code';
import shared from './codeLine.module.css';
import styles from './CodeLines.module.css';
import {placementAt, type Scene, type SceneToken} from './scene';

export type CodeLinesProps = {
  scene: Scene;
  step: number;
  lineCount: number;
  marks?: BandMarks;
  focus?: readonly number[];
  lineNumbers?: boolean;
};

const tokenClass = `${shared.token} ${styles.token}`;
const bandClass = `${shared.band} ${styles.band}`;
const lineNumberClass = `${shared.lineNumber} ${styles.lineNumber}`;

export function CodeLines(props: CodeLinesProps) {
  const lineSlots = createMemo(() =>
    Array.from({length: props.scene.lineCount}),
  );
  const markOf = (line: number): BandMark | undefined =>
    line < props.lineCount ? props.marks?.[line + 1] : undefined;
  const focused = createMemo(() =>
    props.focus?.length ? new Set(props.focus) : undefined,
  );

  const Token = (token: SceneToken) => {
    const placement = () => placementAt(token, props.step);
    const shown = () => token.placements[props.step] !== null;
    const dimmed = () => {
      const lines = focused();
      return lines !== undefined && !lines.has(placement().line + 1);
    };
    return (
      <span
        class={tokenClass}
        data-kind={token.kind}
        data-shown={shown() ? '' : undefined}
        data-dimmed={dimmed() ? '' : undefined}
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
            class={bandClass}
            data-mark={markOf(line)}
            style={{'--line': line}}
          />
        )}
      </Index>
      <Show when={props.lineNumbers}>
        <Index each={lineSlots()}>
          {(_, line) => (
            <span
              class={lineNumberClass}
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
