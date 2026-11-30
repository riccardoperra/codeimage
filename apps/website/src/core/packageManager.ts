import {createSignal} from 'solid-js';

export type PackageManager = 'pnpm' | 'npm';

export const packageManagers: readonly PackageManager[] = ['pnpm', 'npm'];

const runners: Readonly<Record<PackageManager, string>> = {
  pnpm: 'pnpm dlx',
  npm: 'npx',
};

const [packageManager, setPackageManager] =
  createSignal<PackageManager>('pnpm');

export {packageManager, setPackageManager};

export const runPackage = (manager: PackageManager, name: string) =>
  `${runners[manager]} ${name}`;
