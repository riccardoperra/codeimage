import {textStyleProps} from '@codeui/styles/text';
import {Button} from '~/components/Button/Button';
import {CodeWindow} from '~/components/CodeWindow/CodeWindow';
import {windowMetrics} from '~/components/CodeWindow/metrics';
import {Frame} from '~/components/Frame/Frame';
import {Island} from '~/components/Island/Island';
import {backgroundFill} from '~/content/backgrounds';
import {closingCopy} from '~/content/copy';
import {heroSnippet} from '~/content/snippets';
import {editorThemes} from '~/content/themes';
import {editorUrl} from '~/core/constants';
import layout from '~/styles/layout.module.css';
import type {HeroEditor} from '../Hero/heroEditor';
import styles from './Closing.module.css';

export type ClosingProps = {editor: HeroEditor};

export default function Closing(props: ClosingProps) {
  const theme = () => editorThemes[props.editor.shown('theme')];
  const windowStyle = () => props.editor.shown('windowStyle');

  return (
    <section class={styles.closing} aria-labelledby="closing-title">
      <div class={layout.wrap}>
        <Island class={styles.end}>
          <div>
            <h2 id="closing-title" class={styles.heading}>
              {closingCopy.heading}
            </h2>
            <div class={styles.cta}>
              <Button href={editorUrl} external size="lg" variant="primary">
                {closingCopy.cta}
              </Button>
            </div>
            <p
              {...textStyleProps({
                size: 'caption',
                tone: 'hint',
                class: styles.note,
              })}
            >
              {closingCopy.note}
            </p>
          </div>
          <Frame
            fit="width"
            padding={56}
            maxScale={0.8}
            background={backgroundFill(
              props.editor.shown('background'),
              theme(),
            )}
            content={windowMetrics(heroSnippet, windowStyle())}
          >
            <CodeWindow
              snippet={heroSnippet}
              theme={theme()}
              windowStyle={windowStyle()}
              surface="wash"
              border="hairline"
            />
          </Frame>
        </Island>
      </div>
    </section>
  );
}
