import {badgeStyleProps, label as badgeLabelClass} from '@codeui/styles/badge';
import {textStyleProps} from '@codeui/styles/text';
import {For} from 'solid-js';
import {Badge} from '~/components/Badge/Badge';
import {Button} from '~/components/Button/Button';
import {CopyButton} from '~/components/CopyButton/CopyButton';
import {GitHubIcon} from '~/components/Icon/icons';
import {Section, sectionHeading} from '~/components/Section/Section';
import {codeUiCopy} from '~/content/codeui';
import {sectionCopy} from '~/content/copy';
import {codeUiDocsUrl, codeUiUrl} from '~/core/constants';
import {RichTextView} from '~/components/RichTextView/RichTextView';
import styles from './CodeUi.module.css';
import {packageManager} from '~/core/packageManager';
import {PackageManagerSwitch} from '~/components/PackageManagerSwitch/PackageManagerSwitch';
import {Specimen} from './Specimen';

function Packages() {
  return (
    <ul class={styles.packages}>
      <For each={codeUiCopy.packages}>
        {pkg => (
          <li class={styles.package}>
            <b>{pkg.name}</b>
            <Badge tone="beta" />
            <span {...badgeStyleProps({tone: 'neutral', variant: 'outline'})}>
              <span class={badgeLabelClass}>{pkg.tag}</span>
            </span>
          </li>
        )}
      </For>
    </ul>
  );
}

export default function CodeUi() {
  const copy = sectionCopy.codeUi;
  const install = () => codeUiCopy.install(packageManager(), 'solid');
  return (
    <Section
      {...sectionHeading(copy)}
      lead={<RichTextView text={codeUiCopy.lead} codeClass={styles.inline} />}
    >
      <div class={styles.kit}>
        <div class={styles.info}>
          <div class={styles.packageBar}>
            <Packages />
            <PackageManagerSwitch />
          </div>
          <div class={styles.install}>
            <code>
              <span class={styles.prompt} aria-hidden="true">
                $
              </span>
              {install()}
            </code>
            <CopyButton text={install()} label={codeUiCopy.copyInstall} />
          </div>
          <ol class={styles.index} aria-label={codeUiCopy.componentsLabel}>
            <For each={codeUiCopy.components}>
              {(name, index) => (
                <li>
                  <span aria-hidden="true">
                    {String(index() + 1).padStart(2, '0')}
                  </span>
                  {name}
                </li>
              )}
            </For>
            <li class={styles.more}>
              <a href={codeUiDocsUrl} target="_blank" rel="noopener">
                {codeUiCopy.more(
                  codeUiCopy.componentTotal - codeUiCopy.components.length,
                )}
              </a>
            </li>
          </ol>
          <p {...textStyleProps({size: 'md', tone: 'muted'})}>
            <RichTextView text={codeUiCopy.proof} codeClass={styles.inline} />
          </p>
          <div class={styles.actions}>
            <Button href={codeUiDocsUrl} external size="md" variant="primary">
              {codeUiCopy.docs}
            </Button>
            <Button href={codeUiUrl} external size="md" variant="secondary">
              <GitHubIcon />
              {codeUiCopy.github}
            </Button>
          </div>
        </div>
        <div class={styles.showcase}>
          <Specimen />
        </div>
      </div>
    </Section>
  );
}
