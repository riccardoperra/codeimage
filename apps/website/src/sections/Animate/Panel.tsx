import {buttonStyleProps} from '@codeui/styles/button';
import {iconButtonStyleProps} from '@codeui/styles/iconbutton';
import {For, Show} from 'solid-js';
import {PlayIcon} from '~/components/Icon/icons';
import {animatePanelCopy, type HeaderMode} from '~/content/animate';
import type {FilmView} from './filmView';
import styles from './Panel.module.css';
import {PanelExport} from './PanelExport';
import {
  CardsIcon,
  Field,
  ListIcon,
  Segmented,
  Stack,
  Trigger,
} from './PanelParts';
import {PanelRows} from './PanelRows';
import {animated, seconds, switched} from './view';

type PanelProps = {film: FilmView};

const headerModes: readonly HeaderMode[] = ['tab', 'tabs'];

function Tools(props: {film: FilmView}) {
  const tabLabel = (step: number) => animatePanelCopy.tabNumber(step + 1);
  return (
    <div class={styles.tool}>
      <span class={styles.stack}>
        <For each={props.film.panel.rows}>
          {row => (
            <span {...switched(row.tool, styles.toolVariant)}>
              <Show
                when={row.segment.key.startsWith('hold')}
                fallback={
                  <>
                    <span class={styles.toolTitle}>
                      {`${tabLabel(row.segment.step - 1)} → ${tabLabel(row.segment.step)}`}
                    </span>
                    <span
                      {...buttonStyleProps({
                        size: 'xs',
                        variant: 'secondary',
                        ghost: true,
                      })}
                    >
                      {animatePanelCopy.applyAll}
                    </span>
                  </>
                }
              >
                <span class={styles.toolTitle}>
                  {tabLabel(row.segment.step)}
                </span>
                <span class={styles.toolLabel}>{animatePanelCopy.hold}</span>
                <Field
                  value={
                    props.film.timeline.story.steps[row.segment.step].holdMs
                  }
                />
              </Show>
            </span>
          )}
        </For>
      </span>
      <span class={styles.gap} />
      <span {...buttonStyleProps({size: 'xs', variant: 'secondary'})}>
        {animatePanelCopy.addStep}
      </span>
      <span
        {...iconButtonStyleProps({
          size: 'xs',
          variant: 'secondary',
          ghost: true,
        })}
      >
        •••
      </span>
    </div>
  );
}

export function Panel(props: PanelProps) {
  const panel = () => props.film.panel;
  return (
    <div class={styles.panel}>
      <div {...switched(panel().views.animate, styles.animateView)}>
        <div class={styles.bar}>
          <span {...iconButtonStyleProps({size: 'xs', variant: 'primary'})}>
            <PlayIcon class={styles.playIcon} />
          </span>
          <span class={styles.time}>
            <span {...animated(panel().time, styles.now)} />
            {` / ${seconds(props.film.timeline.totalMs)}`}
          </span>
          <span class={styles.gap} />
          <span class={styles.headerField}>
            <span>{animatePanelCopy.header}</span>
            <Trigger class={styles.compactTrigger}>
              <Stack
                items={headerModes.map(mode => ({
                  view: panel().header[mode],
                  label: animatePanelCopy.headerModes[mode],
                }))}
              />
            </Trigger>
          </span>
          <Segmented
            class={styles.layout}
            itemClass={styles.layoutItem}
            items={[
              {key: 'cards', label: <CardsIcon />},
              {key: 'list', label: <ListIcon />},
            ]}
            selected="list"
          />
        </div>
        <div class={styles.strip}>
          <For each={panel().strip}>
            {part => (
              <span
                class={styles.part}
                data-transition={part.transition ? '' : undefined}
                style={{left: `${part.left}%`, width: `${part.width}%`}}
              />
            )}
          </For>
          <span class={styles.track}>
            <span {...animated(panel().playhead, styles.playhead)} />
          </span>
        </div>
        <PanelRows film={props.film} />
        <Tools film={props.film} />
      </div>
      <PanelExport film={props.film} />
    </div>
  );
}
