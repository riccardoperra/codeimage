import {buttonStyleProps} from '@codeui/styles/button';
import {For} from 'solid-js';
import {
  animatePanelCopy,
  type ExportFormat,
  exportFormats,
} from '~/content/animate';
import type {FilmView} from './filmView';
import panelStyles from './Panel.module.css';
import styles from './PanelExport.module.css';
import {Stack, Trigger} from './PanelParts';
import {switched} from './view';

export function PanelExport(props: {film: FilmView}) {
  const formats = Object.keys(exportFormats) as ExportFormat[];
  const byFormat = (label: (format: ExportFormat) => string) =>
    formats.map(format => ({
      view: props.film.panel.format[format],
      label: label(format),
    }));
  return (
    <div {...switched(props.film.panel.views.export, styles.exportView)}>
      <div class={styles.exportHead}>
        <b>{animatePanelCopy.exportTitle}</b>
        <Stack
          items={byFormat(format =>
            animatePanelCopy.exportDescription(exportFormats[format].label),
          )}
        />
      </div>
      <div class={styles.exportRows}>
        <div class={styles.exportRow}>
          <span>{animatePanelCopy.format}</span>
          <span class={styles.radios}>
            <For each={formats}>
              {format => (
                <span class={styles.radio}>
                  <span class={styles.radioMark}>
                    <span
                      {...switched(
                        props.film.panel.format[format],
                        styles.radioDot,
                      )}
                    />
                  </span>
                  {exportFormats[format].label}
                </span>
              )}
            </For>
          </span>
        </div>
        <div class={styles.exportRow}>
          <span>{animatePanelCopy.fps}</span>
          <Trigger class={panelStyles.wideTrigger}>
            <Stack
              items={byFormat(format =>
                animatePanelCopy.fpsValue(exportFormats[format].fps),
              )}
            />
          </Trigger>
        </div>
        <div class={styles.exportRow}>
          <span>{animatePanelCopy.outputSize}</span>
          <Trigger class={panelStyles.wideTrigger}>
            {animatePanelCopy.currentSize}
          </Trigger>
        </div>
        <div class={styles.exportRow}>
          <span>{animatePanelCopy.scale}</span>
          <Trigger class={panelStyles.wideTrigger}>
            {animatePanelCopy.scaleValue}
          </Trigger>
        </div>
      </div>
      <div class={styles.estimate}>
        <span>{animatePanelCopy.estimate}</span>
        <span class={styles.meter}>
          <For each={formats}>
            {format => (
              <span
                {...switched(props.film.panel.format[format], styles.meterFill)}
                data-format={format}
              />
            )}
          </For>
        </span>
      </div>
      <div class={styles.foot}>
        <span
          {...buttonStyleProps({
            size: 'sm',
            variant: 'secondary',
            class: styles.close,
          })}
        >
          {animatePanelCopy.close}
        </span>
        <span {...buttonStyleProps({size: 'sm', variant: 'primary'})}>
          <Stack
            items={byFormat(format =>
              animatePanelCopy.start(exportFormats[format].label),
            )}
          />
        </span>
      </div>
    </div>
  );
}
