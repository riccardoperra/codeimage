import '@codeui/styles/tooltip.css';
import {tooltipStyleProps} from '@codeui/styles/tooltip';
import {createSignal, For, Show} from 'solid-js';
import {Button} from '~/components/Button/Button';
import {CodeWindow} from '~/components/CodeWindow/CodeWindow';
import {windowMetrics} from '~/components/CodeWindow/metrics';
import {CheckIcon} from '~/components/Icon/icons';
import {
  annotateCopy,
  type FlaggedSecret,
  flaggedSecrets,
  lineText,
  secretRules,
  secretsSnippet,
} from '~/content/annotate';
import {backgrounds} from '~/content/backgrounds';
import {editorThemes} from '~/content/themes';
import {isKeyboardInput} from '~/core/inputModality';
import {CardFrame, FeatureCard} from '~/components/FeatureCard/FeatureCard';
import {ButtonMorph} from './ButtonMorph';
import {columnLeft, lineBox, lineTop} from './codeGeometry';
import {createSecretTip, type TipAnchor} from './createSecretTip';
import {WarningIcon} from './icons';
import styles from './SecretsCard.module.css';

const copy = annotateCopy.secrets;
const theme = editorThemes.vsCodeDark2026;
const metrics = windowMetrics(secretsSnippet, 'terminal');

type SecretsState = 'flagged' | 'redacted';

function secretValue(secret: FlaggedSecret) {
  const text = lineText(secretsSnippet.lines[secret.line]);
  return text.slice(secret.column, secret.column + secret.length);
}

function maskOf(secret: FlaggedSecret) {
  const keep = secretRules[secret.rule].keepPrefix;
  return {keep, dots: '•'.repeat(secret.length - keep)};
}

export type SecretsCardProps = {index: string; class?: string};

export function SecretsCard(props: SecretsCardProps) {
  let canvas: HTMLDivElement | undefined;
  const [state, setState] = createSignal<SecretsState>('flagged');
  const redacted = () => state() === 'redacted';
  const tip = createSecretTip(() => canvas);
  const tipText = (secret: FlaggedSecret) =>
    redacted() ? copy.redacted : copy.warning(secretRules[secret.rule].kind);
  const status = () =>
    redacted() ? copy.done : copy.visible(flaggedSecrets.length);

  const toggle = () => {
    tip.hide(true);
    setState(redacted() ? 'flagged' : 'redacted');
  };

  const tipLabel = () => {
    const current = tip.anchor();
    return current ? tipText(flaggedSecrets[current.index]) : '';
  };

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
        canvasRef={element => (canvas = element)}
        background={backgrounds.graphite.gradient ?? theme.frame}
        padding={24}
        content={metrics}
        overlay={
          <Show when={tip.overlay.mounted()}>
            <span
              ref={element => tip.register(element)}
              {...tooltipStyleProps({class: styles.tip})}
              {...tip.overlay.attributes()}
              role="tooltip"
              aria-hidden="true"
              style={{
                left: `${tip.placement().left}px`,
                top: `${tip.placement().top}px`,
                '--cui-popper-content-transform-origin': `${tip.placement().origin}px 100%`,
              }}
              onAnimationEnd={() => tip.overlay.onAnimationEnd()}
            >
              {tipLabel()}
            </span>
          </Show>
        }
      >
        <div class={styles.stack} data-redacted={redacted() ? '' : undefined}>
          <CodeWindow
            snippet={secretsSnippet}
            theme={theme}
            windowStyle="terminal"
            surface="solid"
            border="none"
          />
          <div
            class={styles.secrets}
            style={{
              '--line-box': lineBox,
              '--dots-background': theme.background,
              '--dots-ink': theme.foreground,
            }}
          >
            <For each={flaggedSecrets}>
              {(secret, index) => (
                <SecretMark
                  secret={secret}
                  label={tipText(secret)}
                  onHover={anchor => tip.hover({...anchor, index: index()})}
                  onFocus={anchor => {
                    if (isKeyboardInput())
                      tip.focus({...anchor, index: index()});
                  }}
                  onTap={anchor => tip.toggle({...anchor, index: index()})}
                  onLeave={instant => tip.hide(instant)}
                />
              )}
            </For>
          </div>
        </div>
      </CardFrame>
      <div class={styles.foot}>
        <p class={styles.status} aria-hidden="true">
          <span class={styles.warn} data-on={redacted() ? undefined : ''}>
            <WarningIcon class={styles.warnIcon} />
            {copy.visible(flaggedSecrets.length)}
          </span>
          <span class={styles.done} data-on={redacted() ? '' : undefined}>
            <CheckIcon class={styles.doneIcon} />
            {copy.done}
          </span>
        </p>
        <span class="sr-only" aria-live="polite">
          {status()}
        </span>
        <Button
          size="sm"
          variant={redacted() ? 'secondary' : 'primary'}
          aria-label={redacted() ? copy.undoLabel : copy.redactAll}
          onClick={toggle}
        >
          <ButtonMorph
            done={redacted()}
            idle={copy.redactAll}
            confirmed={copy.undo}
          />
        </Button>
      </div>
    </FeatureCard>
  );
}

type SecretMarkProps = {
  secret: FlaggedSecret;
  label: string;
  onHover: (anchor: Omit<TipAnchor, 'index'>) => void;
  onFocus: (anchor: Omit<TipAnchor, 'index'>) => void;
  onTap: (anchor: Omit<TipAnchor, 'index'>) => void;
  onLeave: (instant: boolean) => void;
};

function SecretMark(props: SecretMarkProps) {
  const mask = () => maskOf(props.secret);
  return (
    <button
      type="button"
      class={styles.secret}
      style={{
        top: lineTop('terminal', props.secret.line),
        left: columnLeft(props.secret.column),
        '--mask-start': `${mask().keep}ch`,
      }}
      onPointerEnter={event => {
        if (event.pointerType === 'mouse')
          props.onHover({element: event.currentTarget});
      }}
      onPointerLeave={event => {
        if (event.pointerType === 'mouse') props.onLeave(false);
      }}
      onPointerUp={event => {
        if (event.pointerType !== 'mouse')
          props.onTap({element: event.currentTarget});
      }}
      onFocus={event => props.onFocus({element: event.currentTarget})}
      onBlur={() => props.onLeave(true)}
      onKeyDown={event => {
        if (event.key === 'Escape') props.onLeave(true);
      }}
    >
      <span class={styles.raw}>{secretValue(props.secret)}</span>
      <span class="sr-only">, {props.label}</span>
      <span class={styles.dots} aria-hidden="true">
        {mask().dots}
      </span>
    </button>
  );
}
