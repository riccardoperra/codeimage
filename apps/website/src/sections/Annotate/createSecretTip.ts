import {createSignal, onCleanup} from 'solid-js';
import {createOverlay} from '~/components/Overlay/createOverlay';

export type TipAnchor = {readonly index: number; readonly element: HTMLElement};

export type TipPlacement = {
  readonly left: number;
  readonly top: number;
  readonly origin: number;
};

const hoverDelay = 400;
const warmFor = 500;
const edge = 8;

export function createSecretTip(canvas: () => HTMLElement | undefined) {
  const [anchor, setAnchor] = createSignal<TipAnchor>();
  const [placement, setPlacement] = createSignal<TipPlacement>({
    left: 0,
    top: 0,
    origin: 0,
  });
  let tip: HTMLElement | undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let warmUntil = 0;
  const overlay = createOverlay({
    ownedBy: () => [anchor()?.element, tip],
    onHide: () => undefined,
  });
  onCleanup(() => clearTimeout(timer));

  const place = (element: HTMLElement) => {
    const box = canvas()?.getBoundingClientRect();
    if (!box) return;
    const rect = element.getBoundingClientRect();
    const half = (tip?.offsetWidth ?? 0) / 2;
    const center = rect.left + rect.width / 2 - box.left;
    const left = Math.min(
      Math.max(center, half + edge),
      Math.max(half + edge, box.width - half - edge),
    );
    setPlacement({left, top: rect.top - box.top, origin: center - left + half});
  };

  const open = (next: TipAnchor, instant: boolean) => {
    clearTimeout(timer);
    setAnchor(next);
    overlay.show(instant);
    place(next.element);
  };

  const hide = (instant: boolean) => {
    clearTimeout(timer);
    if (overlay.open()) warmUntil = Date.now() + warmFor;
    overlay.hide(instant);
  };

  return {
    anchor,
    placement,
    overlay,
    register: (element: HTMLElement) => (tip = element),
    hover(next: TipAnchor) {
      clearTimeout(timer);
      if (overlay.open() || Date.now() < warmUntil) return open(next, true);
      timer = setTimeout(() => open(next, false), hoverDelay);
    },
    focus: (next: TipAnchor) => open(next, true),
    toggle(next: TipAnchor) {
      if (overlay.open() && anchor()?.index === next.index) hide(true);
      else open(next, true);
    },
    hide,
  };
}
