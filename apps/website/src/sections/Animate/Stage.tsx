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
          '--tile-top': geometry().tile.top,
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
          style={{'--tile-left': geometry().tile.firstLeft}}
        >
          <div class={styles.thumb}>
            <span {...animated(exportStage().badge, styles.badge)}>
              <PlayIcon class={styles.badgeIcon} />
              {exportFormats.mp4.label}
            </span>
          </div>
          <p {...animated(exportStage().firstLabel, styles.label)}>
            <b>{exportFormats.mp4.label}</b>
            <span>{animateCopy.tiles.mp4}</span>
          </p>
        </div>
        <div
          {...animated(
            exportStage().second,
            `${styles.tile} ${styles.second}`,
            {
              '--tile-left': geometry().tile.secondLeft,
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
            <span class={styles.badge}>{exportFormats.gif.label}</span>
          </div>
          <p class={styles.label}>
            <b>{exportFormats.gif.label}</b>
            <span>{animateCopy.tiles.gif}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
