import {Section, sectionHeading} from '~/components/Section/Section';
import {sectionCopy} from '~/content/copy';

export default function OpenSource() {
  return <Section {...sectionHeading(sectionCopy.openSource)} />;
}
