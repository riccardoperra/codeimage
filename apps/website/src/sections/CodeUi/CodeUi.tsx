import {Section, sectionHeading} from '~/components/Section/Section';
import {sectionCopy} from '~/content/copy';

export default function CodeUi() {
  return <Section {...sectionHeading(sectionCopy.codeUi)} />;
}
