import '@codeui/styles/accordion.css';
import {
  accordionParts,
  accordionStyleProps,
  chevron as chevronClass,
  content as contentClass,
  contentBody as contentBodyClass,
  header as headerClass,
  item as itemClass,
  root as rootClass,
  title as titleClass,
} from '@codeui/styles/accordion';
import {createSignal, For, onMount} from 'solid-js';
import sectionStyles from '~/components/Section/Section.module.css';
import {sectionCopy} from '~/content/copy';
import {faqEntries, type FaqEntry} from '~/content/faq';
import {isKeyboardInput, prefersReducedMotion} from '~/core/inputModality';
import layout from '~/styles/layout.module.css';
import styles from './Faq.module.css';
import {RichTextView} from '~/components/RichTextView/RichTextView';

const noScriptStyle =
  '#faq .cui-accordion-content{height:auto;opacity:1}#faq .cui-accordion-chevron{visibility:hidden}';

const animates = () => !prefersReducedMotion() && !isKeyboardInput();

type FaqItemProps = {entry: FaqEntry; ready: boolean};

function FaqItem(props: FaqItemProps) {
  const [open, setOpen] = createSignal(false);
  let panel: HTMLDivElement | undefined;
  const triggerId = () => `faq-${props.entry.id}-question`;
  const panelId = () => `faq-${props.entry.id}-answer`;

  const setHeight = (value: string) =>
    panel?.style.setProperty('--cui-accordion-content-height', value);

  const toggle = () => {
    if (!panel) return;
    const next = !open();
    setHeight(`${panel.scrollHeight}px`);
    void panel.offsetHeight;
    setOpen(next);
    if (next && !animates()) setHeight('auto');
  };

  const onTransitionEnd = (event: TransitionEvent) => {
    if (event.target !== panel || event.propertyName !== 'height') return;
    if (open()) setHeight('auto');
  };

  return (
    <div
      class={`${itemClass} ${styles.item}`}
      data-cui={accordionParts.item}
      data-expanded={open() ? '' : undefined}
    >
      <h3
        class={`${headerClass} ${styles.header}`}
        data-cui={accordionParts.header}
      >
        <button
          {...accordionStyleProps({
            density: 'comfortable',
            class: styles.trigger,
          })}
          type="button"
          id={triggerId()}
          aria-expanded={open()}
          aria-controls={panelId()}
          onClick={toggle}
        >
          <span class={titleClass}>{props.entry.question}</span>
          <span class={`${chevronClass} ${styles.chevron}`} aria-hidden="true">
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M6 4l4 4-4 4" />
            </svg>
          </span>
        </button>
      </h3>
      <div
        ref={panel}
        class={`${contentClass} ${styles.content}`}
        data-cui={accordionParts.content}
        id={panelId()}
        role="region"
        aria-labelledby={triggerId()}
        data-open={open() ? '' : undefined}
        inert={props.ready && !open() ? true : undefined}
        onTransitionEnd={onTransitionEnd}
      >
        <div class={`${contentBodyClass} ${styles.body}`}>
          <p>
            <RichTextView text={props.entry.answer} />
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Faq() {
  const copy = sectionCopy.faq;
  const headingId = `${copy.anchor}-title`;
  const [ready, setReady] = createSignal(false);
  const [still, setStill] = createSignal(false);
  onMount(() => {
    setStill(prefersReducedMotion());
    setReady(true);
  });

  return (
    <section
      id={copy.anchor}
      class={sectionStyles.section}
      aria-labelledby={headingId}
    >
      <noscript>
        <style>{noScriptStyle}</style>
      </noscript>
      <div class={`${layout.wrap} ${styles.faq}`}>
        <div>
          <h2 id={headingId} class={sectionStyles.heading}>
            {copy.heading}
          </h2>
        </div>
        <div
          class={`${rootClass} ${styles.list}`}
          data-cui={accordionParts.root}
          data-motion={still() ? 'none' : undefined}
        >
          <For each={faqEntries}>
            {entry => <FaqItem entry={entry} ready={ready()} />}
          </For>
        </div>
      </div>
    </section>
  );
}
