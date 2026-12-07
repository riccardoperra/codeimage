import * as Popover from '@codeui/solid/popover/parts';
import {useModality} from '@core/hooks/isMobile';
import clsx from 'clsx';
import type {FlowProps} from 'solid-js';
import {createSignal} from 'solid-js';
import type {ValidComponent} from '@solidjs/web';
import * as styles from './SidebarPopover.css';

interface SidebarPopoverProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  input: ValidComponent;
  label: string;
  contentClass?: string;
  modalOnDesktop?: boolean;
}

export function SidebarPopover(props: FlowProps<SidebarPopoverProps>) {
  const modality = useModality();
  const [trigger, setTrigger] = createSignal<HTMLElement>();

  return (
    <Popover.Root
      placement={modality === 'mobile' ? 'bottom' : 'right-end'}
      gutter={0}
      open={props.open}
      modal={props.modalOnDesktop && modality === 'full'}
      onOpenChange={open => props.onOpenChange(open)}
    >
      <Popover.Trigger as={props.input} ref={setTrigger} />

      <Popover.Portal
        mount={
          trigger()?.closest('[role="dialog"], [role="alertdialog"]') ??
          undefined
        }
      >
        <Popover.Content
          aria-label={props.label}
          class={clsx(styles.sidebarPopover, props.contentClass)}
        >
          {props.children}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
