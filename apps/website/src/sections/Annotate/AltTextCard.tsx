import {badgeStyleProps, label as badgeLabelClass} from '@codeui/styles/badge';
import {textStyleProps} from '@codeui/styles/text';
import {createSignal, onCleanup} from 'solid-js';
import {Button} from '~/components/Button/Button';
import {modifierLabel} from '~/components/CommandMenu/platform';
import {CheckIcon, CopyIcon} from '~/components/Icon/icons';
import {altText, altTextValue, annotateCopy} from '~/content/annotate';
import {heroSnippet} from '~/content/snippets';
import {FeatureCard} from '~/components/FeatureCard/FeatureCard';
import styles from './AltTextCard.module.css';
import {ButtonMorph} from './ButtonMorph';

const copy = annotateCopy.alt;
const alt = altText(heroSnippet);
const confirmFor = 1600;

type CopyStatus = 'idle' | 'copied' | 'failed';

export type AltTextCardProps = {index: string; class?: string};

export function AltTextCard(props: AltTextCardProps) {
  let text: HTMLPreElement | undefined;
  let reset: ReturnType<typeof setTimeout> | undefined;
  const [status, setStatus] = createSignal<CopyStatus>('idle');
  onCleanup(() => clearTimeout(reset));

  const copyAlt = async () => {
    let copied = true;
    try {
      await navigator.clipboard.writeText(altTextValue(heroSnippet));
    } catch {
      copied = false;
      if (text) getSelection()?.selectAllChildren(text);
    }
    setStatus(copied ? 'copied' : 'failed');
    clearTimeout(reset);
    reset = setTimeout(() => setStatus('idle'), confirmFor);
  };

  const done = () => status() !== 'idle';

  return (
    <FeatureCard
      fresh
      index={props.index}
      title={copy.title}
      body={copy.body}
      class={props.class}
    >
      <div class={styles.alt}>
        <div class={styles.head}>
          <span {...badgeStyleProps({tone: 'neutral', variant: 'outline'})}>
            <span class={badgeLabelClass}>{copy.badge}</span>
          </span>
          <span {...textStyleProps({size: 'caption', tone: 'hint'})}>
            {heroSnippet.name}
          </span>
        </div>
        <pre
          ref={text}
          class={styles.text}
          tabIndex={0}
          aria-label={copy.label}
        >
          <b class={styles.summary}>{alt.head}</b>
          {alt.code}
        </pre>
      </div>
      <div class={styles.foot}>
        <Button size="sm" variant="primary" onClick={() => void copyAlt()}>
          <ButtonMorph
            done={done()}
            idle={
              <>
                <CopyIcon />
                {copy.copy}
              </>
            }
            confirmed={
              <>
                <CheckIcon />
                {status() === 'failed'
                  ? copy.fallback(modifierLabel())
                  : copy.copied}
              </>
            }
          />
        </Button>
        <span class="sr-only" aria-live="polite">
          {status() === 'copied' ? copy.copied : ''}
        </span>
      </div>
    </FeatureCard>
  );
}
