import {textStyleProps} from '@codeui/styles/text';
import {createSignal, createUniqueId} from 'solid-js';
import type {CommandMenuController} from '~/components/CommandMenu/createCommandMenu';
import {CommandMenuTrigger} from '~/components/CommandMenu/CommandMenuTrigger';
import {ModKey} from '~/components/CommandMenu/ModKey';
import {SegmentedControl} from '~/components/SegmentedControl/SegmentedControl';
import {
  annotateCopy,
  editorLayouts,
  type EditorLayout,
} from '~/content/annotate';
import type {EditorTheme} from '~/content/themes';
import {isKeyboardInput} from '~/core/inputModality';
import {FeatureCard} from '~/components/FeatureCard/FeatureCard';
import styles from './LayoutCard.module.css';
import {LayoutMock} from './LayoutMock';

const copy = annotateCopy.layout;
const layoutOptions = editorLayouts.map(value => ({
  value,
  label: copy.layouts[value],
}));

export type LayoutCardProps = {
  index: string;
  theme: EditorTheme;
  frame: string;
  commandMenu: CommandMenuController;
  class?: string;
};

export function LayoutCard(props: LayoutCardProps) {
  const labelId = createUniqueId();
  const [layout, setLayout] = createSignal<EditorLayout>('sidebar');
  const [instant, setInstant] = createSignal(false);

  return (
    <FeatureCard
      fresh
      index={props.index}
      title={copy.title}
      body={
        <>
          {copy.body[0]} <ModKey class={styles.keys} /> {copy.body[1]}
        </>
      }
      class={props.class}
    >
      <LayoutMock
        layout={layout()}
        instant={instant()}
        theme={props.theme}
        frame={props.frame}
      />
      <div class={styles.foot}>
        <div class={styles.control}>
          <span
            id={labelId}
            {...textStyleProps({size: 'sm', tone: 'label', weight: 'medium'})}
          >
            {copy.label}
          </span>
          <SegmentedControl
            options={layoutOptions}
            value={layout()}
            onChange={value => {
              setInstant(isKeyboardInput());
              setLayout(value);
            }}
            labelledBy={labelId}
            size="sm"
          />
        </div>
        <CommandMenuTrigger
          controller={props.commandMenu}
          label={copy.commandMenu}
          class={styles.trigger}
        />
      </div>
    </FeatureCard>
  );
}
