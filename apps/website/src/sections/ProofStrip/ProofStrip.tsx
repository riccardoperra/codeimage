import {
  CalendarIcon,
  CodeIcon,
  LicenseIcon,
  StarIcon,
} from '~/components/Icon/icons';
import {proofCopy} from '~/content/copy';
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
        <StarIcon class={styles.icon} />
        {stars()}
      </li>
      <li>
        <LicenseIcon class={styles.icon} />
        {proofCopy.license}
      </li>
      <li>
        <CalendarIcon class={styles.icon} />
        {proofCopy.since}
      </li>
      <li>
        <CodeIcon class={styles.icon} />
        {proofCopy.builtWith}
      </li>
    </ul>
  );
}
