import {
  CalendarIcon,
  CodeIcon,
  LicenseIcon,
  StarIcon,
} from '~/components/Icon/icons';
import {proofCopy} from '~/content/copy';
import {licenseUrl, solidUrl, stargazersUrl} from '~/core/constants';
import {formatStars, type RepositoryStars} from '~/core/repositoryStats';
import styles from './ProofStrip.module.css';

export type ProofStripProps = {stars: RepositoryStars; class?: string};

export function ProofStrip(props: ProofStripProps) {
  const stars = () =>
    props.stars === '?'
      ? proofCopy.starsUnknown
      : proofCopy.stars(formatStars(props.stars));

  return (
    <ul
      class={props.class ? `${styles.strip} ${props.class}` : styles.strip}
      aria-label={proofCopy.label}
    >
      <li>
        <a
          class={styles.link}
          href={stargazersUrl}
          target="_blank"
          rel="noopener"
        >
          <StarIcon class={styles.icon} />
          {stars()}
        </a>
      </li>
      <li>
        <a class={styles.link} href={licenseUrl} target="_blank" rel="noopener">
          <LicenseIcon class={styles.icon} />
          {proofCopy.license}
        </a>
      </li>
      <li>
        <CalendarIcon class={styles.icon} />
        {proofCopy.since}
      </li>
      <li>
        <a class={styles.link} href={solidUrl} target="_blank" rel="noopener">
          <CodeIcon class={styles.icon} />
          {proofCopy.builtWith}
        </a>
      </li>
    </ul>
  );
}
