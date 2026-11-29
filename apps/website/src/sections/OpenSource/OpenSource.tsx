import {textStyleProps} from '@codeui/styles/text';
import {Button} from '~/components/Button/Button';
import {Island} from '~/components/Island/Island';
import sectionStyles from '~/components/Section/Section.module.css';
import {sectionCopy} from '~/content/copy';
import {openSourceCopy} from '~/content/openSource';
import {contributingUrl, openCollectiveUrl} from '~/core/constants';
import layout from '~/styles/layout.module.css';
import styles from './OpenSource.module.css';

export default function OpenSource() {
  const copy = sectionCopy.openSource;
  const headingId = `${copy.anchor}-title`;
  return (
    <section
      id={copy.anchor}
      class={sectionStyles.section}
      aria-labelledby={headingId}
    >
      <div class={layout.wrap}>
        <Island class={styles.card}>
          <div>
            <h2 id={headingId} class={sectionStyles.heading}>
              {copy.heading}
            </h2>
            <p
              {...textStyleProps({
                size: 'lg',
                tone: 'muted',
                class: styles.body,
              })}
            >
              {openSourceCopy.body}
            </p>
          </div>
          <div class={styles.cta}>
            <Button href={contributingUrl} external size="md" variant="primary">
              {openSourceCopy.contribute}
            </Button>
            <Button
              href={openCollectiveUrl}
              external
              size="md"
              variant="secondary"
            >
              {openSourceCopy.sponsor}
            </Button>
          </div>
        </Island>
      </div>
    </section>
  );
}
