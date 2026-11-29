import '@codeui/styles/link.css';
import {linkStyleProps} from '@codeui/styles/link';
import {textStyleProps} from '@codeui/styles/text';
import {For, Show} from 'solid-js';
import {Badge} from '~/components/Badge/Badge';
import {CopyButton} from '~/components/CopyButton/CopyButton';
import {ExternalIcon} from '~/components/Icon/icons';
import {Island} from '~/components/Island/Island';
import {agentsCopy} from '~/content/agents';
import {cliDocsUrl} from '~/core/constants';
import {RichTextView} from '~/components/RichTextView/RichTextView';
import styles from './Facts.module.css';

export function Facts() {
  return (
    <>
      <FactList />
      <TryIt />
    </>
  );
}

function TryIt() {
  return (
    <Island as="aside" class={styles.tryIt} aria-labelledby="agents-try-it">
      <div class={styles.tryItHead}>
        <h3 id="agents-try-it" class={styles.title}>
          {agentsCopy.tryIt.title}
        </h3>
        <p {...textStyleProps({size: 'sm', tone: 'muted'})}>
          {agentsCopy.tryIt.hint}
        </p>
      </div>
      <div class={styles.prompts}>
        <For each={agentsCopy.tryIt.prompts}>
          {prompt => (
            <div class={styles.prompt}>
              <div class={styles.promptBody}>
                <span class={styles.promptLabel}>{prompt.label}</span>
                <p class={styles.promptText}>{prompt.text}</p>
              </div>
              <CopyButton
                text={prompt.text}
                label={prompt.copy}
                class={styles.promptCopy}
              />
            </div>
          )}
        </For>
      </div>
    </Island>
  );
}

function FactList() {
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
