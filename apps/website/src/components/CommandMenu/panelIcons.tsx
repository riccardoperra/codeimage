import {Icon, type IconProps} from './icons';

export const WindowIcon = (props: IconProps) => (
  <Icon class={props.class}>
    <rect x="2" y="3" width="12" height="10" rx="2" />
    <path d="M2 6h12" />
  </Icon>
);

export const SizeIcon = (props: IconProps) => (
  <Icon class={props.class}>
    <rect x="2.5" y="4" width="11" height="8" rx="1.5" />
  </Icon>
);

export const ActionIcon = (props: IconProps) => (
  <Icon class={props.class}>
    <path d="M3 8h10M9 4l4 4-4 4" />
  </Icon>
);
