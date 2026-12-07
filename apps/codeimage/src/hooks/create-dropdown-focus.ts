export function createDropdownFocus() {
  let trigger: HTMLElement | undefined;
  let panel: HTMLElement | undefined;

  const setTrigger = (element: HTMLElement) => {
    trigger = element;
  };
  const setPanel = (element: HTMLElement) => {
    panel = element;
  };
  const restore = (opener = trigger) => {
    const menu = panel;
    if (!menu) return;
    queueMicrotask(() => {
      const {activeElement, body} = menu.ownerDocument;
      if (activeElement === body || menu.contains(activeElement))
        opener?.focus({preventScroll: true});
    });
  };
  const onOpenChange = (open: boolean) => {
    if (!open) restore();
  };

  const getTrigger = () => trigger;
  return {setTrigger, setPanel, getTrigger, restore, onOpenChange};
}
