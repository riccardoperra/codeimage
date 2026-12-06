import {badgeStyleProps, label as badgeLabelClass} from '@codeui/styles/badge';
import {textStyleProps} from '@codeui/styles/text';
import {For} from 'solid-js';
import {CodeWindow} from '~/components/CodeWindow/CodeWindow';
import {windowMetrics} from '~/components/CodeWindow/metrics';
import {Frame} from '~/components/Frame/Frame';
import {
  annotateCopy,
  feedSizes,
  sizeLabel,
  sizesSnippet,
} from '~/content/annotate';
import {socialSizes} from '~/content/sizes';
import {editorThemes} from '~/content/themes';
import {FeatureCard} from '~/components/FeatureCard/FeatureCard';
import styles from './SizesCard.module.css';

const copy = annotateCopy.sizes;
const theme = editorThemes.nightOwlTheme;
const metrics = windowMetrics(sizesSnippet, 'card');
const columns = feedSizes
  .map(id => `minmax(0, ${socialSizes[id].width}fr)`)
  .join(' ');

export type SizesCardProps = {index: string; class?: string};

export function SizesCard(props: SizesCardProps) {
  return (
    <FeatureCard
      fresh
      index={props.index}
      title={copy.title}
      body={copy.body}
      class={props.class}
    >
      <div class={styles.sizes} style={{'--size-columns': columns}}>
        <For each={feedSizes}>
          {id => {
            const size = socialSizes[id];
            return (
              <figure class={styles.size}>
                <div
                  class={styles.box}
                  style={{'--size-ratio': `${size.width} / ${size.height}`}}
                >
                  <Frame background={theme.frame} content={metrics} size={size}>
                    <CodeWindow
                      snippet={sizesSnippet}
                      theme={theme}
                      windowStyle="card"
                      surface="solid"
                      border="none"
                    />
                  </Frame>
                </div>
                <figcaption class={styles.caption}>
                  <span {...textStyleProps({size: 'caption', tone: 'muted'})}>
                    {size.label}
                  </span>
                  <span
                    {...badgeStyleProps({
                      size: 'md',
                      class: styles.pixels,
                    })}
                  >
                    <span class={badgeLabelClass}>{sizeLabel(id)}</span>
                  </span>
                </figcaption>
              </figure>
            );
          }}
        </For>
      </div>
    </FeatureCard>
  );
}
