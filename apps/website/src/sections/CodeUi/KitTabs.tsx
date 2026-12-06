import '@codeui/styles/tabs.css';
import {
  tabsContent as contentClass,
  tabsHeader as headerClass,
  tabsStyleProps,
} from '@codeui/styles/tabs';
import {textStyleProps} from '@codeui/styles/text';
import {createSignal, createUniqueId, For, onCleanup, onMount} from 'solid-js';
import {codeUiCopy} from '~/content/codeui';
import styles from './KitTabs.module.css';

const tabs = codeUiCopy.specimen.tabs;

const steps: Readonly<Record<string, (index: number, last: number) => number>> =
  {
    ArrowRight: (index, last) => (index === last ? 0 : index + 1),
    ArrowLeft: (index, last) => (index === 0 ? last : index - 1),
    Home: () => 0,
    End: (_, last) => last,
  };

export function KitTabs() {
  const id = createUniqueId();
  const tabId = (index: number) => `${id}-tab-${index}`;
  const panelId = `${id}-panel`;
  const [selected, setSelected] = createSignal(0);
  const [indicator, setIndicator] = createSignal<{
    left: number;
    width: number;
  }>();
  const headers: HTMLButtonElement[] = [];

  const place = () => {
    const header = headers[selected()];
    if (!header?.offsetWidth) return;
    setIndicator({left: header.offsetLeft, width: header.offsetWidth});
  };

  onMount(() => {
    place();
    const observer = new ResizeObserver(place);
    for (const header of headers) observer.observe(header);
    onCleanup(() => observer.disconnect());
  });

  const select = (index: number, focus: boolean) => {
    setSelected(index);
    place();
    if (focus) headers[index]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const step = steps[event.key];
    if (!step) return;
    event.preventDefault();
    select(step(selected(), tabs.items.length - 1), true);
  };

  return (
    <div {...tabsStyleProps.root({class: styles.tabs})}>
      <div
        {...tabsStyleProps.list({class: styles.list})}
        role="tablist"
        aria-label={tabs.label}
        onKeyDown={onKeyDown}
      >
        <For each={tabs.items}>
          {(tab, index) => (
            <button
              ref={element => (headers[index()] = element)}
              class={`${headerClass} ${styles.header}`}
              type="button"
              role="tab"
              id={tabId(index())}
              aria-controls={panelId}
              aria-selected={selected() === index()}
              data-selected={selected() === index() ? '' : undefined}
              tabIndex={selected() === index() ? 0 : -1}
              onClick={() => select(index(), false)}
            >
              {tab.label}
            </button>
          )}
        </For>
        <span
          {...tabsStyleProps.indicator({class: styles.indicator})}
          data-ready={indicator() ? '' : undefined}
          style={{
            width: `${indicator()?.width ?? 0}px`,
            transform: `translateX(${indicator()?.left ?? 0}px)`,
          }}
          aria-hidden="true"
        />
      </div>
      <p
        {...textStyleProps({
          size: 'sm',
          tone: 'muted',
          class: `${contentClass} ${styles.panel}`,
        })}
        role="tabpanel"
        id={panelId}
        aria-labelledby={tabId(selected())}
      >
        {tabs.items[selected()].body}
      </p>
    </div>
  );
}
