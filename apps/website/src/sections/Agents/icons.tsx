import iconStyles from '~/components/Icon/icons.module.css';

export function PauseIcon() {
  return (
    <svg class={iconStyles.icon} viewBox="0 0 16 16" aria-hidden="true">
      <rect x="4" y="3" width="2.75" height="10" rx="0.9" fill="currentColor" />
      <rect
        x="9.25"
        y="3"
        width="2.75"
        height="10"
        rx="0.9"
        fill="currentColor"
      />
    </svg>
  );
}

export function ReplayIcon() {
  return (
    <svg
      class={iconStyles.icon}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M3.2 8a4.8 4.8 0 1 0 1.4-3.4" />
      <path d="M4.4 2.2v2.6H7" />
    </svg>
  );
}
