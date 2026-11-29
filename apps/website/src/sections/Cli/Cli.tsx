import {Section, sectionHeading} from '~/components/Section/Section';
import {sectionCopy} from '~/content/copy';

export default function Cli() {
  return <Section {...sectionHeading(sectionCopy.cli)} />;
}
