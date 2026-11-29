import type {JSX} from 'solid-js';
import type {Animated} from './codeMotion';
import film from './Film.module.css';
import type {Switch} from './panelMotion';

export type AnimatedProps = {
  class: string;
  style?: JSX.CSSProperties;
};

export function animated(
  view: Animated | undefined,
  own?: string,
  style?: JSX.CSSProperties,
): AnimatedProps {
  const classes = [own, view?.motion ? film.anim : undefined];
  return {
    class: classes.filter(Boolean).join(' '),
    style: view?.motion
      ? {...style, '--ci-animate-motion': view.motion}
      : style,
  };
}

export function switched(
  view: Switch,
  own?: string,
  style?: JSX.CSSProperties,
): AnimatedProps {
  return animated(
    view,
    [own, view.on ? undefined : film.off].filter(Boolean).join(' '),
    style,
  );
}

export const seconds = (ms: number) => `${(ms / 1000).toFixed(2)} s`;
