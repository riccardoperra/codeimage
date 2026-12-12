import {textStyleProps} from '@codeui/styles/text';
import {
  createMemo,
  createUniqueId,
  type JSX,
  onCleanup,
  onMount,
  Show,
} from 'solid-js';
import {Button} from '~/components/Button/Button';
import {CodeWindow} from '~/components/CodeWindow/CodeWindow';
import {windowMetrics} from '~/components/CodeWindow/metrics';
import {Frame} from '~/components/Frame/Frame';
import {ExternalIcon, PlayIcon, StopIcon} from '~/components/Icon/icons';
import {SegmentedControl} from '~/components/SegmentedControl/SegmentedControl';
import {backgroundFill} from '~/content/backgrounds';
import {studioCopy} from '~/content/copy';
import {socialSizes} from '~/content/sizes';
import {heroPostWithHeader, heroSnippet} from '~/content/snippets';
import {editorThemes} from '~/content/themes';
import {editorUrl} from '~/core/constants';
import {BackgroundPicker} from './BackgroundPicker';
import {
  heroSizes,
  heroWindowStyles,
  type HeroEditor,
  type HeroSize,
} from './heroEditor';
import styles from './Studio.module.css';
import {ThemePicker} from './ThemePicker';

export type StudioProps = {editor: HeroEditor; commands?: JSX.Element};

const heroSteps = [heroPostWithHeader.snippet, heroSnippet] as const;
const stepMarks = [heroPostWithHeader.marks, undefined] as const;

function socialSizeOf(size: HeroSize) {
  return size === 'auto' ? undefined : socialSizes[size];
}

function readout(size: HeroSize) {
  if (size === 'auto') return studioCopy.autoReadout;
  const target = socialSizes[size];
  return studioCopy.sizeReadout(target.label, target.width, target.height);
}

export function Studio(props: StudioProps) {
  const playing = () => props.editor.state.play !== 'idle';
  const noteId = createUniqueId();
  const windowLabelId = createUniqueId();
  const sizeLabelId = createUniqueId();
  const theme = () => editorThemes[props.editor.shown('theme')];
  const snippet = () => heroSteps[props.editor.step()];
  const windowStyle = () => props.editor.shown('windowStyle');
  const size = () => props.editor.shown('size');
  const metrics = createMemo(() => windowMetrics(snippet(), windowStyle()));
  let root: HTMLDivElement | undefined;

  onMount(() => {
    if (!root) return;
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries)
          props.editor.autoplay(entry.intersectionRatio >= 0.4);
      },
      {threshold: 0.4},
    );
    observer.observe(root);
    onCleanup(() => {
      observer.disconnect();
      props.editor.autoplay(false);
    });
  });

  return (
    <div
      ref={root}
      class={styles.studio}
      role="region"
      aria-label={studioCopy.label}
    >
      <div class={styles.top}>
        {props.commands}
        <Button
          size="sm"
          variant="secondary"
          class={styles.play}
          aria-describedby={noteId}
          onClick={() => props.editor.togglePlay()}
        >
          <Show
            when={playing()}
            fallback={
              <>
                <PlayIcon />
                {studioCopy.play}
              </>
            }
          >
            <StopIcon />
            {studioCopy.stop}
          </Show>
        </Button>
        <span id={noteId} class="sr-only">
          {studioCopy.playDescription}
        </span>
        <span
          {...textStyleProps({
            size: 'caption',
            tone: 'hint',
            class: styles.readout,
          })}
          aria-live="polite"
        >
          {readout(props.editor.state.committed.size)}
        </span>
        <Button
          href={editorUrl}
          external
          size="sm"
          variant="secondary"
          ghost
          aria-label={studioCopy.openInEditor}
        >
          <span class={styles.openLabel}>{studioCopy.openInEditor}</span>
          <ExternalIcon />
        </Button>
      </div>
      <div class={styles.canvas}>
        <div class={styles.stage}>
          <Frame
            background={backgroundFill(
              props.editor.shown('background'),
              theme(),
            )}
            content={metrics()}
            size={socialSizeOf(size())}
          >
            <CodeWindow
              snippet={snippet()}
              steps={heroSteps}
              theme={theme()}
              windowStyle={windowStyle()}
              surface="wash"
              border="hairline"
              marks={stepMarks[props.editor.step()]}
              label={studioCopy.preview}
            />
          </Frame>
        </div>
        <div class={styles.dock} role="group" aria-label={studioCopy.controls}>
          <ThemePicker editor={props.editor} labelClass={styles.dockLabel} />
          <BackgroundPicker
            editor={props.editor}
            labelClass={styles.dockLabel}
          />
          <div class={styles.wide}>
            <span id={windowLabelId} class={styles.dockLabel}>
              {studioCopy.window}
            </span>
            <SegmentedControl
              options={heroWindowStyles.map(value => ({
                value,
                label: studioCopy.windowStyles[value],
              }))}
              value={props.editor.state.committed.windowStyle}
              onChange={value => props.editor.commit('windowStyle', value)}
              labelledBy={windowLabelId}
              size="sm"
              class={styles.segmented}
            />
          </div>
          <div class={styles.wide}>
            <span id={sizeLabelId} class={styles.dockLabel}>
              {studioCopy.size}
            </span>
            <SegmentedControl
              options={heroSizes.map(value => ({
                value,
                label: studioCopy.sizes[value],
              }))}
              value={props.editor.state.committed.size}
              onChange={value => props.editor.commit('size', value)}
              labelledBy={sizeLabelId}
              size="sm"
              class={styles.segmented}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
