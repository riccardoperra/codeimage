import {createEffect, createSignal, onCleanup} from 'solid-js';

export type Overlay = {
  open: () => boolean;
  mounted: () => boolean;
  show: (instant: boolean) => void;
  hide: (instant: boolean) => void;
  attributes: () => {
    'data-expanded': '' | undefined;
    'data-motion': 'none' | undefined;
  };
  onAnimationEnd: () => void;
};

export type OverlayOptions = {
  ownedBy: () => readonly (Element | undefined)[];
  onHide: () => void;
};

export function createOverlay(options: OverlayOptions): Overlay {
  const [open, setOpen] = createSignal(false);
  const [mounted, setMounted] = createSignal(false);
  const [instant, setInstant] = createSignal(false);
  let fallback: ReturnType<typeof setTimeout> | undefined;

  const unmount = () => {
    clearTimeout(fallback);
    if (!open()) setMounted(false);
  };

  const hide = (now: boolean) => {
    if (!open()) return;
    setInstant(now);
    setOpen(false);
    options.onHide();
    if (now) return unmount();
    clearTimeout(fallback);
    fallback = setTimeout(unmount, 400);
  };

  createEffect(() => {
    if (!open()) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (options.ownedBy().some(element => element?.contains(target))) return;
      hide(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    onCleanup(() => document.removeEventListener('pointerdown', onPointerDown));
  });
  onCleanup(() => clearTimeout(fallback));

  return {
    open,
    mounted,
    show: now => {
      clearTimeout(fallback);
      setInstant(now);
      setMounted(true);
      setOpen(true);
    },
    hide,
    attributes: () => ({
      'data-expanded': open() ? '' : undefined,
      'data-motion': instant() ? 'none' : undefined,
    }),
    onAnimationEnd: unmount,
  };
}
