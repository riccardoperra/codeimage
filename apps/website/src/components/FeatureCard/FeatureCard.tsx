import {textStyleProps} from '@codeui/styles/text';
import {createUniqueId, type JSX, Show} from 'solid-js';
import {Badge} from '~/components/Badge/Badge';
import {Frame} from '~/components/Frame/Frame';
import {Island} from '~/components/Island/Island';
import type {WindowMetrics} from '~/components/CodeWindow/metrics';
import styles from './FeatureCard.module.css';

export type FeatureCardProps = {
  title: string;
  body: JSX.Element;
  titleId?: string;
  fresh?: boolean;
  index?: string;
  class?: string;
  children: JSX.Element;
};

export function FeatureCard(props: FeatureCardProps) {
  const fallbackId = createUniqueId();
  const titleId = () => props.titleId ?? fallbackId;
  return (
    <Island
      as="article"
      class={props.class ? `${styles.card} ${props.class}` : styles.card}
      aria-labelledby={titleId()}
    >
      <Show when={props.fresh || props.index}>
        <div class={styles.meta}>
          <Show when={props.fresh}>
            <Badge tone="new" />
          </Show>
          <Show when={props.index}>
            <span class={styles.index} aria-hidden="true">
              {props.index}
            </span>
          </Show>
        </div>
      </Show>
      <h3 id={titleId()} class={styles.title}>
        {props.title}
      </h3>
      <p {...textStyleProps({size: 'md', tone: 'muted', class: styles.body})}>
        {props.body}
      </p>
      {props.children}
    </Island>
  );
}

export type CardFrameProps = {
  background: string;
  content: WindowMetrics;
  padding: number;
  maxScale?: number;
  grow?: boolean;
  class?: string;
  canvasRef?: (element: HTMLDivElement) => void;
  overlay?: JSX.Element;
  children: JSX.Element;
};

export function CardFrame(props: CardFrameProps) {
  return (
    <div
      ref={element => props.canvasRef?.(element)}
      class={props.class ? `${styles.canvas} ${props.class}` : styles.canvas}
      data-grow={props.grow ? '' : undefined}
    >
      <Frame
        fit="width"
        class={styles.fill}
        background={props.background}
        padding={props.padding}
        maxScale={props.maxScale}
        content={props.content}
      >
        {props.children}
      </Frame>
      {props.overlay}
    </div>
  );
}
