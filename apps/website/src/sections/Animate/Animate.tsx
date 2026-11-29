import {Section, sectionHeading} from '~/components/Section/Section';
import {sectionCopy} from '~/content/copy';

export default function Animate() {
  return <Section {...sectionHeading(sectionCopy.animate)} size="xl" />;
}
