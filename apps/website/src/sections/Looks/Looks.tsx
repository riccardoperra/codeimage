import {Section, sectionHeading} from '~/components/Section/Section';
import {sectionCopy} from '~/content/copy';

export default function Looks() {
  return <Section {...sectionHeading(sectionCopy.looks)} />;
}
