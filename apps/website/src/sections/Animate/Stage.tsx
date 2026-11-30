import {For} from 'solid-js';
import {PlayIcon} from '~/components/Icon/icons';
import {animateCopy, type ExportFormat, exportFormats} from '~/content/animate';
import type {FilmView} from './filmView';
import {SceneFrame} from './SceneFrame';
import styles from './Stage.module.css';
import {animated, switched} from './view';

type StageProps = {film: FilmView};

const formats = Object.keys(exportFormats) as ExportFormat[];

export function Stage(props: StageProps) {
  const geometry = () => props.film.geometry;
  const timeline = () => props.film.timeline;
  return (
    <div class={styles.stage} data-still-part aria-hidden="true">
      <div
        class={styles.rig}
        style={{
          '--frame-width': geometry().frame.width,
          '--frame-height': geometry().frame.height,
          '--file-scale': geometry().file.scale,
          '--file-top': geometry().file.top,
          '--file-height': geometry().file.height,
        }}
      >
        <div {...animated(props.film.exportStage.flyer, styles.flyer)}>
          <SceneFrame
            film={props.film}
            step={0}
            header={timeline().story.initial.header}
            moving
          />
        </div>
        <div {...animated(props.film.exportStage.file, styles.file)}>
          <For each={formats}>
            {format => (
              <p {...switched(props.film.panel.format[format], styles.fileRow)}>
                <span class={styles.fileFormat}>
                  {format === 'mp4' ? (
                    <PlayIcon class={styles.fileIcon} />
                  ) : undefined}
                  {exportFormats[format].label}
                </span>
                <b class={styles.fileName}>{animateCopy.fileName(format)}</b>
                <span class={styles.fileUse}>{animateCopy.uses[format]}</span>
                <span class={styles.fileMeta}>
                  {animateCopy.fileMeta(
                    exportFormats[format].fps,
                    timeline().totalMs,
                  )}
                </span>
              </p>
            )}
          </For>
        </div>
      </div>
    </div>
  );
}
