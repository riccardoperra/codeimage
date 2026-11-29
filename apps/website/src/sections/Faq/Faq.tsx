import {Section, sectionHeading} from '~/components/Section/Section';
import {sectionCopy} from '~/content/copy';

export default function Faq() {
  return <Section {...sectionHeading(sectionCopy.faq)} />;
}
