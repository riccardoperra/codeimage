import type {TerminalState} from '@codeimage/store/editor/model';
import {getTerminalState} from '@codeimage/store/editor/terminal';
import {useI18n} from '@codeimage/locale';
import {OptionCardGroup} from '@codeui/solid/option-card';
import type {AppLocaleEntries} from '../../../i18n';
import type {ChoiceControl} from './fields';
import type {JSX} from '@solidjs/web';
import {createMemo, Show} from 'solid-js';
import * as styles from './controls.css';
import {WindowPreview} from './WindowPreview';

function PreviewTiles(props: {
  control: ChoiceControl;
  id?: string;
  label: string;
  compact?: boolean;
  art: (key: string) => JSX.Element;
}) {
  const items = createMemo(() =>
    props.control.options().map(option => ({
      value: option.key,
      get label() {
        return <span class={styles.windowTileCaption}>{option.label}</span>;
      },
      get preview() {
        return (
          <div class={styles.windowTilePreview}>{props.art(option.key)}</div>
        );
      },
    })),
  );
  return (
    <OptionCardGroup
      id={props.id}
      items={items()}
      class={styles.windowGrid}
      classes={{itemLabel: styles.windowTile, preview: styles.windowTileArt}}
      variant="tile"
      data-compact={props.compact || undefined}
      aria-label={props.label}
      value={props.control.value()}
      onChange={props.control.set}
    />
  );
}

export function WindowStyleTiles(props: {control: ChoiceControl}) {
  const [t] = useI18n<AppLocaleEntries>();
  const terminal = getTerminalState();
  return (
    <PreviewTiles
      control={props.control}
      label={t('editor.windowStyle')}
      art={style => (
        <WindowPreview style={style} surface={terminal.state.surface} />
      )}
    />
  );
}

const SURFACES = [
  'solid',
  'wash',
] as const satisfies readonly TerminalState['surface'][];

/** The current window drawn with each surface, with a few lines of code to show the body. */
export function SurfaceTiles(props: {control: ChoiceControl; id: string}) {
  const terminal = getTerminalState();
  return (
    <PreviewTiles
      control={props.control}
      id={props.id}
      label={props.control.label()}
      compact
      art={key => (
        <Show when={SURFACES.find(surface => surface === key)}>
          {surface => (
            <WindowPreview style={terminal.state.type} surface={surface()}>
              <div class={styles.codeLines}>
                <span />
                <span />
              </div>
            </WindowPreview>
          )}
        </Show>
      )}
    />
  );
}
