import {textStyleProps} from '@codeui/styles/text';
import {createSignal, createUniqueId, For} from 'solid-js';
import {CopyButton} from '~/components/CopyButton/CopyButton';
import {Island} from '~/components/Island/Island';
import {Section, sectionHeading} from '~/components/Section/Section';
import {
  type CliCommand,
  cliCommands,
  cliCopy,
  initialCliCommand,
} from '~/content/cli';
import {sectionCopy} from '~/content/copy';
import {RichTextView} from '~/components/RichTextView/RichTextView';
import styles from './Cli.module.css';
import {CliOutput} from './CliOutput';
import {CommandText} from '~/components/CommandText/CommandText';

type CommandRowProps = {
  entry: CliCommand;
  active: boolean;
  onActivate: () => void;
};

function CommandRow(props: CommandRowProps) {
  const labelId = createUniqueId();
  return (
    <li
      class={styles.command}
      data-active={props.active ? '' : undefined}
      onPointerEnter={event => {
        if (event.pointerType === 'mouse') props.onActivate();
      }}
      onFocusIn={() => props.onActivate()}
    >
      <span
        id={labelId}
        {...textStyleProps({
          size: 'caption',
          tone: 'hint',
          class: styles.label,
        })}
      >
        {props.entry.label}
      </span>
      <div class={styles.line}>
        <span class={styles.prompt} aria-hidden="true">
          $
        </span>
        <CommandText command={props.entry.command} class={styles.code} />
        <CopyButton
          text={props.entry.command}
          label={cliCopy.copy(props.entry.label)}
        />
      </div>
    </li>
  );
}

export default function Cli() {
  const [active, setActive] = createSignal(initialCliCommand);

  return (
    <Section
      {...sectionHeading(sectionCopy.cli)}
      lead={<RichTextView text={cliCopy.lead} codeClass={styles.inline} />}
    >
      <div class={styles.cli}>
        <Island
          class={styles.terminal}
          role="region"
          aria-label={cliCopy.terminal}
        >
          <div class={styles.head} aria-hidden="true">
            <i />
            <i />
            <i />
            <span {...textStyleProps({size: 'caption', tone: 'hint'})}>
              {cliCopy.shell}
            </span>
          </div>
          <ol class={styles.commands} aria-label={cliCopy.commands}>
            <For each={cliCommands}>
              {(entry, index) => (
                <CommandRow
                  entry={entry}
                  active={active() === index()}
                  onActivate={() => setActive(index())}
                />
              )}
            </For>
          </ol>
          <p
            {...textStyleProps({size: 'sm', tone: 'muted', class: styles.foot})}
          >
            {cliCopy.foot}
          </p>
        </Island>
        <CliOutput command={cliCommands[active()]} />
      </div>
    </Section>
  );
}
