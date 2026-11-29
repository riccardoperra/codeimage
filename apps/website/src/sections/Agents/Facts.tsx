import '@codeui/styles/link.css';
import {linkStyleProps} from '@codeui/styles/link';
import {textStyleProps} from '@codeui/styles/text';
import {For, Show} from 'solid-js';
import {Badge} from '~/components/Badge/Badge';
import {ExternalIcon} from '~/components/Icon/icons';
import {Island} from '~/components/Island/Island';
import {agentsCopy} from '~/content/agents';
import {cliDocsUrl} from '~/core/constants';
import {RichTextView} from '~/components/RichTextView/RichTextView';
import styles from './Facts.module.css';

export function Facts() {
  return (
    <div class={styles.facts}>
      <For each={agentsCopy.facts}>
        {fact => (
          <Island as="article" class={styles.fact}>
            <h3 class={styles.title}>
              {fact.title}
              <Show when={'badge' in fact && fact.badge}>
                {tone => <Badge tone={tone()} />}
              </Show>
            </h3>
            <p
              {...textStyleProps({
                size: 'sm',
                tone: 'muted',
                class: styles.body,
              })}
            >
              <RichTextView text={fact.body} codeClass={styles.code} />
            </p>
            <Show when={'link' in fact && fact.link}>
              {link => (
                <a
                  {...linkStyleProps({
                    variant: 'underline',
                    class: styles.link,
                  })}
                  href={cliDocsUrl}
                  target="_blank"
                  rel="noopener"
                >
                  {link().label}
                  <ExternalIcon class={styles.linkIcon} />
                </a>
              )}
            </Show>
          </Island>
        )}
      </For>
    </div>
  );
}
