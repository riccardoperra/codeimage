import {Section, sectionHeading} from '~/components/Section/Section';
import {sectionCopy} from '~/content/copy';

export default function Annotate() {
  return <Section {...sectionHeading(sectionCopy.annotate)} />;
}
