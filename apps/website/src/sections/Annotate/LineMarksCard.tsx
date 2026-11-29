import {textStyleProps} from '@codeui/styles/text';
import {createMemo, createSignal, Index} from 'solid-js';
import {Button} from '~/components/Button/Button';
import {CodeWindow} from '~/components/CodeWindow/CodeWindow';
import {windowMetrics} from '~/components/CodeWindow/metrics';
import {SegmentedControl} from '~/components/SegmentedControl/SegmentedControl';
import {
  annotateCopy,
  markModeOrder,
  markModes,
  marksSnippet,
} from '~/content/annotate';
import {backgrounds} from '~/content/backgrounds';
import {editorThemes} from '~/content/themes';
import {CardFrame, FeatureCard} from '~/components/FeatureCard/FeatureCard';
import {lineBox, lineTop} from './codeGeometry';
import {
  currentMarks,
  cycleMark,
  drawnMarks,
  initialLineMarks,
  resetMarks,
  withMode,
} from './lineMarks';
import styles from './LineMarksCard.module.css';

const copy = annotateCopy.marks;
const theme = editorThemes.vsCodeDark2026;
const metrics = windowMetrics(marksSnippet, 'editor', {lineNumbers: true});
const modeOptions = markModeOrder.map(value => ({
  value,
  label: markModes[value].label,
}));

const stepByKey: Readonly<Record<string, number>> = {
  ArrowDown: 1,
  ArrowUp: -1,
};

export type LineMarksCardProps = {index: string; class?: string};

export function LineMarksCard(props: LineMarksCardProps) {
  const [state, setState] = createSignal(initialLineMarks());
  const [active, setActive] = createSignal(0);
  const lineButtons: HTMLButtonElement[] = [];
  const marks = () => currentMarks(state());
  const drawn = createMemo(() => drawnMarks(marks()));

  const focusLine = (line: number) => {
    const target = Math.max(0, Math.min(marksSnippet.lines.length - 1, line));
    setActive(target);
    lineButtons[target]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent, line: number) => {
    if (event.key === 'Home') return focusLine(0);
    if (event.key === 'End') return focusLine(marksSnippet.lines.length - 1);
    const step = stepByKey[event.key];
    if (step === undefined) return;
    event.preventDefault();
    focusLine(line + step);
  };

  return (
    <FeatureCard
      fresh
      index={props.index}
      title={copy.title}
      body={copy.body}
      class={props.class}
    >
      <CardFrame
        grow
        background={backgrounds.ocean.gradient ?? theme.frame}
        padding={36}
        content={metrics}
      >
        <div class={styles.stack}>
          <CodeWindow
            snippet={marksSnippet}
            theme={theme}
            windowStyle="editor"
            surface="solid"
            border="none"
            lineNumbers
            marks={drawn().bands}
            focus={drawn().focus}
          />
          <div
            class={styles.lines}
            role="group"
            aria-label={copy.linesLabel}
            style={{'--line-ink': theme.foreground, '--line-box': lineBox}}
          >
            <Index each={marksSnippet.lines}>
              {(_, line) => (
                <button
                  ref={element => (lineButtons[line] = element)}
                  type="button"
                  class={styles.line}
                  data-marked={marks()[line + 1] ? '' : undefined}
                  tabIndex={active() === line ? 0 : -1}
                  aria-label={copy.line(line + 1, marks()[line + 1])}
                  style={{top: lineTop('editor', line)}}
                  onClick={() => {
                    setActive(line);
                    setState(current => cycleMark(current, line + 1));
                  }}
                  onKeyDown={event => onKeyDown(event, line)}
                />
              )}
            </Index>
          </div>
        </div>
      </CardFrame>
      <div class={styles.foot}>
        <SegmentedControl
          options={modeOptions}
          value={state().mode}
          onChange={mode => setState(current => withMode(current, mode))}
          label={copy.modeLabel}
          size="sm"
        />
        <span
          {...textStyleProps({
            size: 'caption',
            tone: 'hint',
            class: styles.hint,
          })}
          aria-live="polite"
        >
          {markModes[state().mode].hint}
        </span>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => setState(current => resetMarks(current))}
        >
          {copy.reset}
        </Button>
      </div>
    </FeatureCard>
  );
}
