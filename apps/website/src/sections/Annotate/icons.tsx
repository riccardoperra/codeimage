import styles from './icons.module.css';

type IconProps = {class?: string};

export const WarningIcon = (props: IconProps) => (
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
    <path d="M8 1.8l6.6 11.7H1.4z" />
    <path d="M8 6.3v3.3" />
    <circle cx="8" cy="11.5" r=".85" fill="currentColor" stroke="none" />
  </svg>
);
