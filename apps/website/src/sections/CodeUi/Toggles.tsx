import '@codeui/styles/checkbox.css';
import '@codeui/styles/switch.css';
import '@codeui/styles/tooltip.css';
import {
  checkboxStyleProps,
  content as checkboxContentClass,
  icon as checkboxIconClass,
  indicator as checkboxIndicatorClass,
  input as checkboxInputClass,
  label as checkboxLabelClass,
} from '@codeui/styles/checkbox';
import {switchStyleProps} from '@codeui/styles/switch';
import {tooltipStyleProps} from '@codeui/styles/tooltip';
import {createSignal, createUniqueId, onCleanup} from 'solid-js';
import {Button} from '~/components/Button/Button';
import {CopyIcon} from '~/components/Icon/icons';
import {codeUiCopy} from '~/content/codeui';
import {packageManager} from '~/core/packageManager';
import styles from './Toggles.module.css';

const copy = codeUiCopy.specimen;

export function KitCheckbox() {
  const [checked, setChecked] = createSignal(true);
  const state = () => (checked() ? '' : undefined);
  return (
    <label
      {...checkboxStyleProps.root({fieldSize: 'md'})}
      data-checked={state()}
    >
      <input
        class={checkboxInputClass}
        type="checkbox"
        checked={checked()}
        onChange={event => setChecked(event.currentTarget.checked)}
      />
      <span
        {...checkboxStyleProps.control({size: 'md'})}
        data-checked={state()}
        aria-hidden="true"
      >
        <span class={checkboxIndicatorClass}>
          <svg
            class={checkboxIconClass}
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            stroke-width="2.2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M3.5 8.5l3 3 6-7" />
          </svg>
        </span>
      </span>
      <span class={checkboxContentClass}>
        <span class={checkboxLabelClass}>{copy.lineNumbers}</span>
      </span>
    </label>
  );
}

export function KitSwitch() {
  const [checked, setChecked] = createSignal(false);
  const state = () => (checked() ? '' : undefined);
  return (
    <label {...switchStyleProps.root({size: 'md'})}>
      <input
        {...switchStyleProps.input({size: 'md', class: styles.switchInput})}
        type="checkbox"
        role="switch"
        checked={checked()}
        onChange={event => setChecked(event.currentTarget.checked)}
      />
      <span
        {...switchStyleProps.control({size: 'md'})}
        data-checked={state()}
        aria-hidden="true"
      >
        <span
          {...switchStyleProps.thumb({size: 'md'})}
          data-checked={state()}
        />
      </span>
      <span {...switchStyleProps.label({size: 'md'})}>{copy.signature}</span>
    </label>
  );
}

const copiedFor = 1600;

export function KitTooltip() {
  const tipId = createUniqueId();
  const [open, setOpen] = createSignal(false);
  const [copied, setCopied] = createSignal(false);
  let reset: ReturnType<typeof setTimeout> | undefined;
  onCleanup(() => clearTimeout(reset));

  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(
        codeUiCopy.install(packageManager(), 'styles'),
      );
    } catch {
      return;
    }
    setCopied(true);
    setOpen(true);
    clearTimeout(reset);
    reset = setTimeout(() => setCopied(false), copiedFor);
  };

  return (
    <div class={styles.tooltip}>
      <div
        {...tooltipStyleProps({class: styles.tip})}
        role="tooltip"
        id={tipId}
        data-expanded={open() ? '' : undefined}
      >
        {copied() ? copy.tooltip.done : copy.tooltip.idle}
      </div>
      <Button
        icon
        size="sm"
        variant="secondary"
        aria-label={copy.tooltip.label}
        aria-describedby={tipId}
        onPointerEnter={() => setOpen(true)}
        onPointerLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={event => {
          if (event.key === 'Escape') setOpen(false);
        }}
        onClick={() => void copyText()}
      >
        <CopyIcon />
      </Button>
    </div>
  );
}
