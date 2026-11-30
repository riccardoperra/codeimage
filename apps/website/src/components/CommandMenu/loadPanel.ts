import stylesheet from '@codeui/styles/commandmenu.css?url';
import type CommandMenuPanel from './CommandMenuPanel';

type PanelModule = {default: typeof CommandMenuPanel};

let pending: Promise<PanelModule> | undefined;

function loadStylesheet(): Promise<void> {
  return new Promise(resolve => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = stylesheet;
    link.onload = () => resolve();
    link.onerror = () => resolve();
    document.head.append(link);
  });
}

export function loadCommandMenuPanel(): Promise<PanelModule> {
  pending ??= Promise.all([
    import('./CommandMenuPanel'),
    loadStylesheet(),
  ]).then(([module]) => module);
  return pending;
}
