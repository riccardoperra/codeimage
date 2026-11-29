import '@codeui/styles/kbd.css';
import '@codeui/styles/textfield.css';
import {badgeStyleProps, label as badgeLabelClass} from '@codeui/styles/badge';
import {kbdStyleProps} from '@codeui/styles/kbd';
import {textFieldStyleProps} from '@codeui/styles/textfield';
import {createSignal, createUniqueId, For, type JSX, onMount} from 'solid-js';
import {Button} from '~/components/Button/Button';
import {Island} from '~/components/Island/Island';
import {SegmentedControl} from '~/components/SegmentedControl/SegmentedControl';
import {codeUiCopy} from '~/content/codeui';
import {FontSelect} from './FontSelect';
import {KitTabs} from './KitTabs';
import styles from './Specimen.module.css';
import {KitCheckbox, KitSwitch, KitTooltip} from './Toggles';

const copy = codeUiCopy.specimen;

type FilterValue = (typeof copy.filter.options)[number]['value'];

function Cell(props: {name: string; wide?: boolean; children: JSX.Element}) {
  return (
    <div class={styles.cell} data-wide={props.wide ? '' : undefined}>
      <div class={styles.body}>{props.children}</div>
      <span class={styles.name}>{props.name}</span>
    </div>
  );
}

function SearchField() {
  const inputId = createUniqueId();
  return (
    <div {...textFieldStyleProps.root({fieldSize: 'sm', class: styles.field})}>
      <label class="sr-only" for={inputId}>
        {copy.search.label}
      </label>
      <input
        {...textFieldStyleProps.input({size: 'sm', variant: 'filled'})}
        id={inputId}
        type="text"
        placeholder={copy.search.placeholder}
        autocomplete="off"
        spellcheck={false}
      />
    </div>
  );
}

function Shortcut() {
  const [modifier, setModifier] = createSignal<string>(copy.shortcut.mac);
  onMount(() => {
    if (!/Mac|iPhone|iPad/.test(navigator.userAgent)) {
      setModifier(copy.shortcut.other);
    }
  });
  return (
    <span class={styles.keys}>
      <kbd {...kbdStyleProps({size: 'md'})}>{modifier()}</kbd>
      <kbd {...kbdStyleProps({size: 'md'})}>{copy.shortcut.key}</kbd>
    </span>
  );
}

export function Specimen() {
  const [filter, setFilter] = createSignal<FilterValue>('all');
  const names = codeUiCopy.components;

  return (
    <Island class={styles.specimen} role="group" aria-label={copy.label}>
      <Cell name={names[0]} wide>
        <Button size="sm" variant="primary">
          {copy.buttons.primary}
        </Button>
        <Button size="sm" variant="secondary">
          {copy.buttons.secondary}
        </Button>
      </Cell>
      <Cell name={names[1]} wide>
        <SegmentedControl
          options={copy.filter.options}
          value={filter()}
          onChange={setFilter}
          label={copy.filter.label}
          size="sm"
        />
      </Cell>
      <Cell name={names[2]} wide>
        <SearchField />
      </Cell>
      <Cell name={names[3]} wide>
        <FontSelect />
      </Cell>
      <Cell name={names[4]}>
        <KitCheckbox />
      </Cell>
      <Cell name={names[5]}>
        <KitSwitch />
      </Cell>
      <Cell name={names[6]}>
        <Shortcut />
      </Cell>
      <Cell name={names[7]}>
        <KitTooltip />
      </Cell>
      <Cell name={names[8]} wide>
        <KitTabs />
      </Cell>
      <Cell name={names[9]} wide>
        <For each={copy.badges}>
          {badge => (
            <span
              {...badgeStyleProps({
                size: 'md',
                tone: badge.tone,
                variant: badge.variant,
              })}
            >
              <span class={badgeLabelClass}>{badge.label}</span>
            </span>
          )}
        </For>
      </Cell>
    </Island>
  );
}
