import {badgeStyleProps, label as badgeLabelClass} from '@codeui/styles/badge';
import {For, Show} from 'solid-js';
import {Island} from '~/components/Island/Island';
import {exportCopy} from '~/content/export';
import {editorThemes} from '~/content/themes';
import {
  type ControlPoint,
  contours,
  glyphs,
  lineViewBox,
  pixelLine,
  pixelZoom,
  rasterTheme,
  selectedGlyph,
  zoomMarker,
  zoomViewBox,
} from './glyphData';
import styles from './Glyphs.module.css';

const anchorSize = 4.4 * zoomMarker;
const controlRadius = 1.5 * zoomMarker;

function handlePath(contour: readonly ControlPoint[]) {
  return `M${contour.map(([x, y]) => `${x} ${y}`).join('L')}Z`;
}

function Point(props: {point: ControlPoint}) {
  return (
    <Show
      when={props.point[2]}
      fallback={
        <circle
          class={styles.control}
          cx={props.point[0]}
          cy={props.point[1]}
          r={controlRadius}
        />
      }
    >
      <rect
        class={styles.anchor}
        x={props.point[0] - anchorSize / 2}
        y={props.point[1] - anchorSize / 2}
        width={anchorSize}
        height={anchorSize}
      />
    </Show>
  );
}

function RowBadge(props: {label: string; tone: 'neutral' | 'info'}) {
  return (
    <span
      {...badgeStyleProps({
        size: 'md',
        tone: props.tone,
        variant: 'soft',
        class: styles.badge,
      })}
    >
      <span class={badgeLabelClass}>{props.label}</span>
    </span>
  );
}

export function Glyphs() {
  const pixelBackground = editorThemes[rasterTheme].background;
  const selected = glyphs[selectedGlyph];

  return (
    <Island as="figure" class={styles.glyphs}>
      <div
        class={`${styles.row} ${styles.pixels}`}
        data-cui-theme="dark"
        style={{'--pixel-background': pixelBackground}}
      >
        <RowBadge label={exportCopy.rows.pixels} tone="neutral" />
        <div class={styles.body}>
          <img
            class={styles.raster}
            src={pixelLine.src}
            width={pixelLine.width}
            height={pixelLine.height}
            alt=""
          />
          <span class={styles.zoom}>
            <img
              class={styles.raster}
              src={pixelZoom.src}
              width={pixelZoom.width}
              height={pixelZoom.height}
              alt=""
            />
          </span>
        </div>
      </div>
      <div class={styles.row}>
        <RowBadge label={exportCopy.rows.outlines} tone="info" />
        <div class={styles.body}>
          <svg class={styles.line} viewBox={lineViewBox} aria-hidden="true">
            <For each={glyphs}>
              {glyph => (
                <path
                  class={styles.glyph}
                  data-selected={glyph === selected ? '' : undefined}
                  d={glyph.path}
                />
              )}
            </For>
          </svg>
          <span class={styles.zoom}>
            <svg viewBox={zoomViewBox} aria-hidden="true">
              <path class={styles.glyph} data-selected="" d={selected.path} />
              <For each={contours}>
                {contour => (
                  <>
                    <path class={styles.handle} d={handlePath(contour)} />
                    <For each={contour}>{point => <Point point={point} />}</For>
                  </>
                )}
              </For>
            </svg>
          </span>
        </div>
      </div>
      <figcaption class="sr-only">{exportCopy.figure}</figcaption>
    </Island>
  );
}
