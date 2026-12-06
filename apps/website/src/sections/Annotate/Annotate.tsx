import type {CommandMenuController} from '~/components/CommandMenu/createCommandMenu';
import {Section, sectionHeading} from '~/components/Section/Section';
import {backgroundFill} from '~/content/backgrounds';
import {sectionCopy} from '~/content/copy';
import {editorThemes} from '~/content/themes';
import type {HeroEditor} from '../Hero/heroEditor';
import styles from './Annotate.module.css';
import {AltTextCard} from './AltTextCard';
import {LayoutCard} from './LayoutCard';
import {LineMarksCard} from './LineMarksCard';
import {SecretsCard} from './SecretsCard';
import {SignatureCard} from './SignatureCard';
import {SizesCard} from './SizesCard';

export type AnnotateProps = {
  editor: HeroEditor;
  commandMenu: CommandMenuController;
};

export default function Annotate(props: AnnotateProps) {
  const theme = () => editorThemes[props.editor.shown('theme')];

  return (
    <Section {...sectionHeading(sectionCopy.annotate)}>
      <div class={styles.grid}>
        <LineMarksCard index="01" class={styles.wide} />
        <AltTextCard index="02" class={styles.narrow} />
        <SizesCard index="03" class={styles.wide} />
        <SignatureCard index="04" class={styles.narrow} />
        <SecretsCard index="05" class={styles.narrow} />
        <LayoutCard
          index="06"
          class={styles.wide}
          theme={theme()}
          frame={backgroundFill(props.editor.shown('background'), theme())}
          commandMenu={props.commandMenu}
        />
      </div>
    </Section>
  );
}
