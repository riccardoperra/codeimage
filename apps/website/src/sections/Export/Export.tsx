import '@codeui/styles/link.css';
import {linkStyleProps} from '@codeui/styles/link';
import {textStyleProps} from '@codeui/styles/text';
import {For, type JSX, splitProps} from 'solid-js';
import iconStyles from '~/components/Icon/icons.module.css';
import {ExternalIcon} from '~/components/Icon/icons';
import {Section, sectionHeading} from '~/components/Section/Section';
import {sectionCopy} from '~/content/copy';
import {exportCopy} from '~/content/export';
import {takumiUrl} from '~/core/constants';
import styles from './Export.module.css';
import {Glyphs} from './Glyphs';

type TakumiLinkProps = {children: JSX.Element} & Omit<
  JSX.AnchorHTMLAttributes<HTMLAnchorElement>,
  'children' | 'href' | 'target' | 'rel'
>;

function TakumiLink(props: TakumiLinkProps) {
  const [own, rest] = splitProps(props, ['children']);
  return (
    <a {...rest} href={takumiUrl} target="_blank" rel="noopener">
      {own.children}
      <span class="sr-only"> ({exportCopy.linkHint})</span>
    </a>
  );
}

function ClipboardIcon() {
  return (
    <svg
      class={`${iconStyles.icon} ${styles.formatIcon}`}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <rect x="3.5" y="3" width="9" height="11" rx="1.8" />
      <path d="M6 3V2.4c0-.5.4-.9.9-.9h2.2c.5 0 .9.4.9.9V3" />
    </svg>
  );
}

function Engine() {
  return (
    <figure class={styles.engine} aria-label={exportCopy.engine.label}>
      <TakumiLink class={`${styles.node} ${styles.source}`}>
        {exportCopy.engine.source}
        <ExternalIcon class={styles.sourceIcon} />
      </TakumiLink>
      <svg
        class={styles.lines}
        viewBox="0 0 64 80"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 40C30 40 30 16 64 16" />
        <path d="M0 40C30 40 30 64 64 64" />
      </svg>
      <span class={styles.targets}>
        <For each={exportCopy.engine.targets}>
          {target => <span class={styles.node}>{target}</span>}
        </For>
      </span>
    </figure>
  );
}

export default function Export() {
  const lead = exportCopy.lead;
  return (
    <Section
      {...sectionHeading(sectionCopy.export)}
      lead={
        <>
          {lead.before}
          <TakumiLink
            {...linkStyleProps({variant: 'underline', class: styles.link})}
          >
            {lead.link}
          </TakumiLink>
          {lead.after}
        </>
      }
    >
      <div class={styles.export}>
        <Glyphs />
        <div class={styles.side}>
          <ul class={styles.points}>
            <For each={exportCopy.points}>
              {point => (
                <li>
                  <h3 class={styles.pointTitle}>{point.title}</h3>
                  <p
                    {...textStyleProps({
                      size: 'md',
                      tone: 'muted',
                      class: styles.pointBody,
                    })}
                  >
                    {point.body}
                  </p>
                </li>
              )}
            </For>
          </ul>
          <ul class={styles.formats} aria-label={exportCopy.formats.label}>
            <For each={exportCopy.formats.files}>
              {format => <li class={styles.format}>{format}</li>}
            </For>
            <li class={`${styles.format} ${styles.clipboard}`}>
              <ClipboardIcon />
              {exportCopy.formats.clipboard}
            </li>
          </ul>
          <Engine />
        </div>
      </div>
    </Section>
  );
}
