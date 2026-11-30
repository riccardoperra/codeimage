import type {JSX} from 'solid-js';
import styles from './CommandMenu.module.css';

export type IconProps = {class?: string};

export function Icon(props: IconProps & {children: JSX.Element}) {
  return (
    <svg
      class={props.class ? `${styles.icon} ${props.class}` : styles.icon}
      viewBox="0 0 16 16"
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

export const SearchIcon = (props: IconProps) => (
  <Icon class={props.class}>
    <circle cx="7" cy="7" r="4.5" />
    <path d="M10.5 10.5L14 14" />
  </Icon>
);
