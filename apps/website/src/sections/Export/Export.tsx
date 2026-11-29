import {Section, sectionHeading} from '~/components/Section/Section';
import {sectionCopy} from '~/content/copy';

export default function Export() {
  return <Section {...sectionHeading(sectionCopy.export)} />;
}
