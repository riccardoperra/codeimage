import type {JSX} from 'solid-js';
import styles from './icons.module.css';

type IconProps = {class?: string};

function Icon(props: IconProps & {viewBox?: string; children: JSX.Element}) {
  return (
    <svg
      class={props.class ? `${styles.icon} ${props.class}` : styles.icon}
      viewBox={props.viewBox ?? '0 0 16 16'}
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      {props.children}
    </svg>
  );
}

export const GitHubIcon = (props: IconProps) => (
  <Icon class={props.class} viewBox="0 0 24 24">
    <path
      fill="currentColor"
      stroke="none"
      d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
    />
  </Icon>
);

export const MenuIcon = () => (
  <Icon>
    <path d="M2 4h12M2 8h12M2 12h12" />
  </Icon>
);

export const SunIcon = (props: IconProps) => (
  <Icon class={props.class}>
    <circle cx="8" cy="8" r="3" />
    <path d="M8 1.5v1.2M8 13.3v1.2M1.5 8h1.2M13.3 8h1.2M3.4 3.4l.85.85M11.75 11.75l.85.85M3.4 12.6l.85-.85M11.75 4.25l.85-.85" />
  </Icon>
);

export const MoonIcon = (props: IconProps) => (
  <Icon class={props.class}>
    <path d="M13.5 9.6A5.5 5.5 0 0 1 6.4 2.5a5.5 5.5 0 1 0 7.1 7.1z" />
  </Icon>
);

export const StopIcon = () => (
  <Icon>
    <rect
      x="3"
      y="3"
      width="10"
      height="10"
      rx="1.5"
      fill="currentColor"
      stroke="none"
    />
  </Icon>
);

export const PlayIcon = (props: IconProps) => (
  <Icon class={props.class}>
    <path
      fill="currentColor"
      stroke="none"
      d="M4.5 2.8v10.4a.6.6 0 0 0 .9.5l8.2-5.2a.6.6 0 0 0 0-1L5.4 2.3a.6.6 0 0 0-.9.5z"
    />
  </Icon>
);

export const ArrowDownIcon = (props: IconProps) => (
  <Icon class={props.class}>
    <path d="M8 3v10M3.5 8.5L8 13l4.5-4.5" />
  </Icon>
);

export const ExternalIcon = (props: IconProps) => (
  <Icon class={props.class}>
    <path d="M5 11L11 5M6.5 5H11v4.5" />
  </Icon>
);

export const ChevronDownIcon = (props: IconProps) => (
  <Icon class={props.class}>
    <path d="M4 6l4 4 4-4" />
  </Icon>
);

export const CheckIcon = (props: IconProps) => (
  <Icon class={props.class}>
    <path d="M3.5 8.5l3 3 6-7" />
  </Icon>
);

export const CopyIcon = (props: IconProps) => (
  <Icon class={props.class}>
    <rect x="5.5" y="5.5" width="8" height="8" rx="2" />
    <path d="M10.5 3.5v-.3A1.7 1.7 0 0 0 8.8 1.5H4.2A1.7 1.7 0 0 0 2.5 3.2v4.6a1.7 1.7 0 0 0 1.7 1.7h.3" />
  </Icon>
);

export const StarIcon = (props: IconProps) => (
  <Icon class={props.class}>
    <path d="M8 1.8l1.85 3.85 4.2.55-3.07 2.92.78 4.18L8 11.27 4.24 13.3l.78-4.18L1.95 6.2l4.2-.55z" />
  </Icon>
);

export const LicenseIcon = (props: IconProps) => (
  <Icon class={props.class}>
    <path d="M8 2.5v11M5 13.5h6M3 4.5h10M3 4.5L1.5 9a1.9 1.9 0 0 0 3 0zM13 4.5L11.5 9a1.9 1.9 0 0 0 3 0z" />
  </Icon>
);

export const CalendarIcon = (props: IconProps) => (
  <Icon class={props.class}>
    <rect x="2.5" y="3.5" width="11" height="10" rx="2" />
    <path d="M2.5 6.8h11M5.5 2v3M10.5 2v3" />
  </Icon>
);

export const CodeIcon = (props: IconProps) => (
  <Icon class={props.class}>
    <path d="M5.5 4.5L2 8l3.5 3.5M10.5 4.5L14 8l-3.5 3.5" />
  </Icon>
);

export function ImageFileIcon(props: IconProps) {
  return (
    <svg
      class={props.class ? `${styles.icon} ${props.class}` : styles.icon}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.4"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2.5" width="12" height="11" rx="2.5" />
      <circle cx="6" cy="6.5" r="1.3" fill="currentColor" stroke="none" />
      <path d="M2.8 12l3.6-3.4 2.4 2.2 2-1.8 2.6 2.4" />
    </svg>
  );
}
