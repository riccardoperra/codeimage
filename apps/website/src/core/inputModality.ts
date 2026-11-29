export function trackInputModality() {
  const root = document.documentElement;
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    root.dataset.cuiInput = 'keyboard';
  };
  const onPointerDown = () => {
    root.dataset.cuiInput = 'pointer';
  };
  addEventListener('keydown', onKeyDown, true);
  addEventListener('pointerdown', onPointerDown, true);
  return () => {
    removeEventListener('keydown', onKeyDown, true);
    removeEventListener('pointerdown', onPointerDown, true);
  };
}

export function isKeyboardInput() {
  return document.documentElement.dataset.cuiInput === 'keyboard';
}

export function prefersReducedMotion() {
  return matchMedia('(prefers-reduced-motion: reduce)').matches;
}
