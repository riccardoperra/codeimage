import {Section, sectionHeading} from '~/components/Section/Section';
import {sectionCopy} from '~/content/copy';

export default function Agents() {
  return <Section {...sectionHeading(sectionCopy.agents)} />;
}
