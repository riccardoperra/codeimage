import {createSignal} from 'solid-js';

export type PackageManager = 'pnpm' | 'npm';

export const packageManagers: readonly PackageManager[] = ['pnpm', 'npm'];

export const packageManagerStorageKey = 'codeimage:landing-package-manager';

const runners: Readonly<Record<PackageManager, string>> = {
  pnpm: 'pnpm dlx',
  npm: 'npx',
};

const isPackageManager = (value: unknown): value is PackageManager =>
  value === 'pnpm' || value === 'npm';

const [packageManager, setPackageManager] =
  createSignal<PackageManager>('pnpm');

export {packageManager};

function applyStoredPackageManager(key: string) {
  try {
    const stored = localStorage.getItem(key);
    if (stored === 'pnpm' || stored === 'npm') {
      document.documentElement.dataset.packageManager = stored;
    }
  } catch {
    return;
  }
}

export const packageManagerScript = `(${applyStoredPackageManager.toString()})(${JSON.stringify(packageManagerStorageKey)})`;

export function restorePackageManager() {
  const stored = document.documentElement.dataset.packageManager;
  if (isPackageManager(stored)) setPackageManager(stored);
}

export function choosePackageManager(manager: PackageManager) {
  setPackageManager(manager);
  document.documentElement.dataset.packageManager = manager;
  try {
    localStorage.setItem(packageManagerStorageKey, manager);
  } catch {
    return;
  }
}

export const runPackage = (manager: PackageManager, name: string) =>
  `${runners[manager]} ${name}`;
