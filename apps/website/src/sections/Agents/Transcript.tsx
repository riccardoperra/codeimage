import {For, type JSX, Show} from 'solid-js';
import {CheckIcon} from '~/components/Icon/icons';
import {type AgentMode, agentsCopy} from '~/content/agents';
import {CommandText} from '~/components/CommandText/CommandText';
import {
  argsPreview,
  type Cursor,
  type RowStatus,
  rowStatus,
  type Step,
} from './model';
import styles from './Transcript.module.css';

function rowContent(step: Step, status: RowStatus): JSX.Element {
  switch (step.kind) {
    case 'thinking':
      return (
        <span
          class={styles.thinking}
          data-running={status === 'running' ? '' : undefined}
        >
          {status === 'done'
            ? agentsCopy.thought(step.run)
            : agentsCopy.thinking}
        </span>
      );
    case 'tool':
      return (
        <>
          <span class={styles.tool}>{step.call.tool}</span>
          <span class={styles.args}>{argsPreview(step.call)}</span>
        </>
      );
    case 'skill':
      return (
        <>
          <span class={styles.tool}>{agentsCopy.skill}</span>
          <span class={styles.args}>{step.name}</span>
        </>
      );
    case 'command':
      return <CommandText command={step.command()} class={styles.command} />;
    case 'output':
      return (
        <>
          <code class={styles.output} data-stream={step.stream}>
            <OutputText text={step.text} highlight={step.highlight} />
          </code>
          <span class={styles.stream}>{step.stream}</span>
        </>
      );
    case 'exit':
      return <span class={styles.exit}>{agentsCopy.exit(step.code)}</span>;
  }
}

function OutputText(props: {text: string; highlight?: string}) {
  const parts = () => {
    const at = props.highlight ? props.text.lastIndexOf(props.highlight) : -1;
    return at < 0 || !props.highlight
      ? undefined
      : {
          before: props.text.slice(0, at),
          match: props.highlight,
          after: props.text.slice(at + props.highlight.length),
        };
  };
  return (
    <Show when={parts()} fallback={props.text}>
      {part => (
        <>
          {part().before}
          <span class={styles.fast}>{part().match}</span>
          {part().after}
        </>
      )}
    </Show>
  );
}

type RowProps = {
  step: Step;
  status: RowStatus;
  current: boolean;
  onJump: () => void;
};

function Row(props: RowProps) {
  const marked = () =>
    props.step.kind === 'tool' ||
    props.step.kind === 'thinking' ||
    props.step.kind === 'skill' ||
    props.step.kind === 'command';
  const statusText = () =>
    props.status === 'hidden' ? '' : agentsCopy.status[props.status];

  return (
    <li class={styles.item} data-status={props.status}>
      <button
        type="button"
        class={styles.row}
        data-kind={props.step.kind}
        data-current={props.current ? '' : undefined}
        aria-current={props.current ? 'step' : undefined}
        onClick={() => props.onJump()}
      >
        <Show when={marked()}>
          <span class={styles.mark} aria-hidden="true">
            <CheckIcon class={styles.check} />
          </span>
        </Show>
        {rowContent(props.step, props.status)}
        <Show when={marked()}>
          <span class="sr-only">, {statusText()}</span>
        </Show>
      </button>
    </li>
  );
}

function Request(props: {text: string}) {
  const parts = () => {
    const [first, ...rest] = props.text.split(' ');
    return first.startsWith('/')
      ? {command: first, text: ` ${rest.join(' ')}`}
      : {command: '', text: props.text};
  };
  return (
    <p class={styles.request}>
      <Show when={parts().command}>
        <code class={styles.slash}>{parts().command}</code>
      </Show>
      {parts().text}
    </p>
  );
}

export type TranscriptProps = {
  mode: AgentMode;
  steps: readonly Step[];
  sending: boolean;
  waiting: boolean;
  cursor: Cursor;
  reached: number;
  paused: boolean;
  onJump: (index: number) => void;
};

export function Transcript(props: TranscriptProps) {
  const last = () => props.steps.length;
  const mode = () => agentsCopy.modes[props.mode];

  return (
    <div class={styles.transcript}>
      <div
        class={styles.turn}
        data-who="you"
        data-sent={props.sending ? '' : undefined}
        data-waiting={props.waiting ? '' : undefined}
      >
        <span class={styles.who}>{agentsCopy.you}</span>
        <Request text={agentsCopy.requests[props.mode]} />
      </div>
      <div class={styles.turn}>
        <span class={styles.who}>
          {agentsCopy.agent}
          <span class={styles.via}>{mode().via}</span>
        </span>
        <ol
          class={styles.rows}
          aria-label={agentsCopy.steps[props.mode]}
          data-paused={props.paused ? '' : undefined}
        >
          <For each={props.steps}>
            {(step, index) => (
              <Row
                step={step}
                status={rowStatus(step, index() + 1, {
                  cursor: props.cursor,
                  reached: props.reached,
                  last: last(),
                })}
                current={props.cursor.index === index() + 1}
                onJump={() => props.onJump(index() + 1)}
              />
            )}
          </For>
        </ol>
      </div>
    </div>
  );
}
