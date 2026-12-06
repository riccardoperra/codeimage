import {textStyleProps} from '@codeui/styles/text';
import {createSignal, type JSX} from 'solid-js';
import {Badge} from '~/components/Badge/Badge';
import {CommandText} from '~/components/CommandText/CommandText';
import {CopyButton} from '~/components/CopyButton/CopyButton';
import {Island} from '~/components/Island/Island';
import {PackageManagerSwitch} from '~/components/PackageManagerSwitch/PackageManagerSwitch';
import {SegmentedControl} from '~/components/SegmentedControl/SegmentedControl';
import {type AgentPrompt, agentsCopy} from '~/content/agents';
import {RichTextView} from '~/components/RichTextView/RichTextView';
import type {RichText} from '~/content/richText';
import {packageManager} from '~/core/packageManager';
import styles from './Setup.module.css';

const copy = agentsCopy.setup;

const promptOptions = copy.prompts.map(prompt => ({
  value: prompt.id,
  label: prompt.label,
}));

function Way(props: {
  index: number;
  title: string;
  body: RichText;
  children: JSX.Element;
}) {
  return (
    <li class={styles.way}>
      <h4 class={styles.wayTitle}>
        <span class={styles.wayIndex} aria-hidden="true">
          {props.index}
        </span>
        {props.title}
      </h4>
      <p {...textStyleProps({size: 'sm', tone: 'muted', class: styles.body})}>
        <RichTextView text={props.body} codeClass={styles.inline} />
      </p>
      {props.children}
    </li>
  );
}

function InstallWay() {
  const command = () => copy.install.command(packageManager());
  return (
    <Way index={1} title={copy.install.title} body={copy.install.body}>
      <div class={styles.box}>
        <span class={styles.dollar} aria-hidden="true">
          $
        </span>
        <CommandText command={command()} bin="skills" class={styles.code} />
        <CopyButton text={command()} label={copy.install.copy} />
      </div>
      <p {...textStyleProps({size: 'sm', tone: 'hint'})}>
        <RichTextView text={copy.install.followUp} codeClass={styles.inline} />
      </p>
    </Way>
  );
}

function AskWay() {
  const [selected, setSelected] = createSignal<AgentPrompt>('animation');
  const prompt = () =>
    copy.prompts.find(entry => entry.id === selected()) ?? copy.prompts[0];
  const text = () => prompt().text(packageManager());
  return (
    <Way index={2} title={copy.ask.title} body={copy.ask.body}>
      <SegmentedControl
        options={promptOptions}
        value={selected()}
        onChange={setSelected}
        label={copy.ask.label}
        size="sm"
        class={styles.promptSwitch}
      />
      <div class={styles.box}>
        <p class={styles.prompt}>{text()}</p>
        <CopyButton text={text()} label={prompt().copy} />
      </div>
    </Way>
  );
}

export function Setup() {
  return (
    <Island as="aside" class={styles.setup} aria-labelledby="agents-setup">
      <div class={styles.head}>
        <div class={styles.intro}>
          <div class={styles.title}>
            <h3 id="agents-setup">{copy.title}</h3>
            <Badge tone="new" />
          </div>
          <p {...textStyleProps({size: 'sm', tone: 'muted'})}>{copy.hint}</p>
        </div>
        <PackageManagerSwitch class={styles.manager} />
      </div>
      <ol class={styles.ways}>
        <InstallWay />
        <AskWay />
      </ol>
      <p {...textStyleProps({size: 'caption', tone: 'hint'})}>{copy.note}</p>
    </Island>
  );
}
