export function isApplePlatform(): boolean {
  return /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent);
}

export function modifierLabel(): string {
  return isApplePlatform() ? '⌘' : 'Ctrl';
}
