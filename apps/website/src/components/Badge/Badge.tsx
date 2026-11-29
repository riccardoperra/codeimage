import {
  badgeStyleProps,
  label as badgeLabelClass,
  type BadgeStyleOptions,
} from '@codeui/styles/badge';
import type {JSX} from 'solid-js';
import {badgeLabels, type BadgeTone} from '~/content/copy';

type Appearance = Required<Pick<BadgeStyleOptions, 'tone' | 'variant'>>;

const appearances: Readonly<Record<BadgeTone, Appearance>> = {
  new: {tone: 'info', variant: 'soft'},
  beta: {tone: 'warning', variant: 'outline'},
  experimental: {tone: 'warning', variant: 'outline'},
  comingSoon: {tone: 'neutral', variant: 'soft'},
  planned: {tone: 'neutral', variant: 'outline'},
  neutral: {tone: 'neutral', variant: 'soft'},
};

export type BadgeProps = {
  tone: BadgeTone;
  size?: 'sm' | 'md';
  class?: string;
  children?: JSX.Element;
};

export function Badge(props: BadgeProps) {
  const label = () =>
    props.children ??
    (props.tone === 'neutral' ? undefined : badgeLabels[props.tone]);

  return (
    <span
      {...badgeStyleProps({
        ...appearances[props.tone],
        size: props.size,
        class: props.class,
      })}
    >
      <span class={badgeLabelClass}>{label()}</span>
    </span>
  );
}
