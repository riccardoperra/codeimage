import {textStyleProps} from '@codeui/styles/text';
import {For} from 'solid-js';
import {CodeWindow} from '~/components/CodeWindow/CodeWindow';
import {windowMetrics} from '~/components/CodeWindow/metrics';
import {
  annotateCopy,
  type SignatureStyle,
  signatureSnippet,
  signatureStyles,
} from '~/content/annotate';
import {backgrounds} from '~/content/backgrounds';
import {editorThemes} from '~/content/themes';
import {CardFrame, FeatureCard} from '~/components/FeatureCard/FeatureCard';
import styles from './SignatureCard.module.css';

const copy = annotateCopy.signature;
const theme = editorThemes.vsCodeDark2026;
const metrics = windowMetrics(signatureSnippet, 'card');

type SignatureMarkProps = {
  variant: SignatureStyle;
  initials: string;
  handle: string;
  class?: string;
};

function SignatureMark(props: SignatureMarkProps) {
  return (
    <span
      class={props.class ? `${styles.mark} ${props.class}` : styles.mark}
      data-style={props.variant}
      aria-hidden="true"
    >
      <span class={styles.avatar}>{props.initials}</span>
      {props.handle}
    </span>
  );
}

export type SignatureCardProps = {index: string; class?: string};

export function SignatureCard(props: SignatureCardProps) {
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
        background="var(--ci-signature-frame)"
        padding={24}
        content={metrics}
        overlay={
          <SignatureMark
            variant="pill"
            initials={copy.sample.initials}
            handle={copy.sample.handle}
            class={styles.signed}
          />
        }
      >
        <div class={styles.room}>
          <CodeWindow
            snippet={signatureSnippet}
            theme={theme}
            windowStyle="card"
            surface="solid"
            border="none"
          />
        </div>
      </CardFrame>
      <ul
        class={styles.styles}
        aria-label={copy.stylesLabel}
        style={{'--chip-background': backgrounds.sunset.gradient ?? ''}}
      >
        <For each={signatureStyles}>
          {style => (
            <li class={styles.tile}>
              <span class={styles.chip}>
                <SignatureMark
                  variant={style}
                  initials={copy.example.initials}
                  handle={copy.example.handle}
                />
              </span>
              <span {...textStyleProps({size: 'caption', tone: 'muted'})}>
                {copy.styles[style]}
              </span>
            </li>
          )}
        </For>
      </ul>
    </FeatureCard>
  );
}
