import {createMemo, type JSX, Show, untrack} from 'solid-js';
import {CodeWindow} from '~/components/CodeWindow/CodeWindow';
import {windowMetrics} from '~/components/CodeWindow/metrics';
import {Frame} from '~/components/Frame/Frame';
import {CheckIcon} from '~/components/Icon/icons';
import {agentsCopy} from '~/content/agents';
import type {Snippet} from '~/content/code';
import {socialSizes} from '~/content/sizes';
import {editorThemes} from '~/content/themes';
import {ImageFileIcon} from '~/components/Icon/icons';
import type {DemoState, ImageState, SavedFile} from './model';
import styles from './Stage.module.css';

const twoStops =
  /^linear-gradient\(\s*(-?[\d.]+deg)\s*,\s*(.+?)\s+0%\s*,\s*(.+?)\s+100%\s*\)$/;

const interpolatedFill =
  'linear-gradient(var(--agents-fill-angle), var(--agents-fill-from), var(--agents-fill-to))';

function fillVars(frame: string): JSX.CSSProperties | undefined {
  const match = twoStops.exec(frame);
  if (!match) return undefined;
  return {
    '--agents-fill-angle': match[1],
    '--agents-fill-from': match[2],
    '--agents-fill-to': match[3],
  };
}

type ImageViewProps = {
  image: ImageState;
  snippets: readonly Snippet[];
  exported: boolean;
};

function ImageView(props: ImageViewProps) {
  const flashes = untrack(() => !props.exported);
  const theme = () => editorThemes[props.image.theme];
  const fill = () => fillVars(theme().frame);
  const size = () =>
    props.image.size ? socialSizes[props.image.size] : undefined;
  const metrics = createMemo(() =>
    windowMetrics(props.image.snippet, props.image.windowStyle),
  );
  const label = () =>
    agentsCopy.image(
      props.image.snippet.name,
      theme().name,
      size()?.label ?? agentsCopy.freeSize,
    );

  return (
    <div class={styles.image} style={fill()}>
      <Frame
        background={fill() ? interpolatedFill : theme().frame}
        content={metrics()}
        size={size()}
        overlay={
          <Show when={flashes && props.exported}>
            <span class={styles.flash} aria-hidden="true" />
          </Show>
        }
      >
        <CodeWindow
          snippet={props.image.snippet}
          steps={props.snippets}
          theme={theme()}
          windowStyle={props.image.windowStyle}
          surface="wash"
          border="hairline"
          marks={props.image.marks}
          label={label()}
        />
      </Frame>
    </div>
  );
}

function FileChip(props: {file: SavedFile}) {
  const size = () => socialSizes[props.file.size];
  return (
    <span class={styles.chip}>
      <ImageFileIcon class={styles.chipIcon} />
      <span class={styles.chipName}>
        {props.file.name ?? props.file.format}
      </span>
      <span class={styles.chipMeta}>
        {agentsCopy.pixels(size().width, size().height)}
      </span>
      <Show when={props.file.ms}>
        {ms => <span class={styles.chipFast}>{agentsCopy.duration(ms())}</span>}
      </Show>
      <Show when={!props.file.name}>
        <span class={styles.chipDone}>
          <CheckIcon class={styles.chipCheck} />
          {agentsCopy.downloaded}
        </span>
      </Show>
    </span>
  );
}

export type StageProps = {
  state: DemoState;
  final: DemoState;
  snippets: readonly Snippet[];
  run: number;
};

export function Stage(props: StageProps) {
  const slot = () => {
    const size = props.final.image?.size;
    return size ? socialSizes[size] : socialSizes.x;
  };

  return (
    <div class={styles.stage}>
      <div class={styles.canvas}>
        <Show when={{run: props.run}} keyed>
          <Show
            when={props.state.image}
            fallback={
              <div
                class={styles.slot}
                style={{'--slot-ratio': slot().width / slot().height}}
              >
                <span>{agentsCopy.noImage}</span>
              </div>
            }
          >
            {image => (
              <ImageView
                image={image()}
                snippets={props.snippets}
                exported={props.state.file !== null}
              />
            )}
          </Show>
        </Show>
      </div>
      <div class={styles.dock} aria-live="polite">
        <Show when={props.state.file}>
          {file => <FileChip file={file()} />}
        </Show>
      </div>
    </div>
  );
}
