import {PlayIcon} from '~/components/Icon/icons';
import {animateCopy, exportFormats} from '~/content/animate';
import type {FilmView} from './filmView';
import {SceneFrame} from './SceneFrame';
import styles from './Stage.module.css';
import {animated} from './view';

type StageProps = {film: FilmView};

export function Stage(props: StageProps) {
  const geometry = () => props.film.geometry;
  const exportStage = () => props.film.exportStage;
  const timeline = () => props.film.timeline;
  return (
    <div class={styles.stage} data-still-part aria-hidden="true">
      <div
        class={styles.rig}
        style={{
          '--frame-width': geometry().frame.width,
          '--frame-height': geometry().frame.height,
          '--tile-scale': geometry().tile.scale,
        }}
      >
        <div {...animated(exportStage().flyer, styles.flyer)}>
          <SceneFrame
            film={props.film}
            step={0}
            header={timeline().story.initial.header}
            moving
          />
        </div>
        <div
          class={`${styles.tile} ${styles.first}`}
          style={{
            '--tile-left': geometry().tile.firstLeft,
            '--tile-top': geometry().tile.firstTop,
          }}
        >
          <div class={styles.thumb}>
            <span {...animated(exportStage().badge, styles.badge)}>
              <PlayIcon class={styles.badgeIcon} />
              <b>{exportFormats.mp4.label}</b>
              <span class={styles.badgeUse}>{animateCopy.tiles.mp4}</span>
            </span>
          </div>
        </div>
        <div
          {...animated(
            exportStage().second,
            `${styles.tile} ${styles.second}`,
            {
              '--tile-left': geometry().tile.secondLeft,
              '--tile-top': geometry().tile.secondTop,
            },
          )}
        >
          <div class={styles.thumb}>
            <div class={styles.thumbFrame}>
              <SceneFrame
                film={props.film}
                step={timeline().story.steps.length - 1}
                header={timeline().final.header}
                moving={false}
              />
            </div>
            <span class={styles.badge}>
              <b>{exportFormats.gif.label}</b>
              <span class={styles.badgeUse}>{animateCopy.tiles.gif}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
