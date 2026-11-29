import {textStyleProps} from '@codeui/styles/text';
import {type JSX, Show} from 'solid-js';
import type {SectionCopy} from '~/content/copy';
import layout from '~/styles/layout.module.css';
import {Badge} from '../Badge/Badge';
import styles from './Section.module.css';

export type SectionProps = {
  id: string;
  heading: JSX.Element;
  eyebrow?: JSX.Element;
  lead?: JSX.Element;
  size?: 'default' | 'xl';
  class?: string;
  children?: JSX.Element;
};

export function Section(props: SectionProps) {
  const headingId = () => `${props.id}-title`;
  return (
    <section
      id={props.id}
      class={props.class ? `${styles.section} ${props.class}` : styles.section}
      aria-labelledby={headingId()}
    >
      <div class={layout.wrap}>
        <header class={styles.head}>
          <Show when={props.eyebrow}>
            <div class={styles.eyebrow}>{props.eyebrow}</div>
          </Show>
          <h2
            id={headingId()}
            class={styles.heading}
            data-size={props.size ?? 'default'}
          >
            {props.heading}
          </h2>
          <Show when={props.lead}>
            <p
              {...textStyleProps({
                size: 'lg',
                tone: 'muted',
                class: styles.lead,
              })}
            >
              {props.lead}
            </p>
          </Show>
        </header>
        {props.children}
      </div>
    </section>
  );
}

export function sectionHeading(
  copy: SectionCopy,
): Pick<SectionProps, 'id' | 'heading' | 'eyebrow'> {
  const eyebrow = copy.eyebrow;
  return {
    id: copy.anchor,
    heading: copy.heading,
    eyebrow: eyebrow && (
      <Badge tone={eyebrow.tone} size="md">
        {eyebrow.label}
      </Badge>
    ),
  };
}
