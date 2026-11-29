import {
  children,
  createComputed,
  createEffect,
  type JSX,
  on,
  onCleanup,
  Show,
} from 'solid-js';
import {cssDuration, cssValue} from '~/core/cssTokens';
import {isKeyboardInput, prefersReducedMotion} from '~/core/inputModality';
import type {SocialSize} from '~/content/sizes';
import type {WindowMetrics} from '../CodeWindow/metrics';
import styles from './Frame.module.css';

export type FrameFit = 'contain' | 'width';

export type FrameProps = {
  background: string;
  content: WindowMetrics;
  size?: SocialSize;
  fit?: FrameFit;
  padding?: number;
  maxScale?: number;
  class?: string;
  overlay?: JSX.Element;
  children: JSX.Element;
};

function fontSize(element: HTMLElement) {
  return parseFloat(getComputedStyle(element).fontSize);
}

function visualScale(element: HTMLElement) {
  const transform = getComputedStyle(element).transform;
  return transform === 'none' ? 1 : new DOMMatrixReadOnly(transform).a;
}

type Snapshot = {readonly rect: DOMRect; readonly size: number};

function createFitMotion(
  layer: () => HTMLElement | undefined,
  content: () => HTMLElement | undefined,
  changes: () => unknown,
) {
  let before: Snapshot | undefined;
  let animation: Animation | undefined;
  let clearAnimating: ReturnType<typeof setTimeout> | undefined;
  onCleanup(() => clearTimeout(clearAnimating));

  createComputed(
    on(
      changes,
      () => {
        const surface = layer();
        const element = content();
        before = undefined;
        if (!surface || !element) return;
        if (prefersReducedMotion() || isKeyboardInput()) return;
        before = {
          rect: element.getBoundingClientRect(),
          size: fontSize(element) * visualScale(element),
        };
        surface.dataset.animating = '';
        clearTimeout(clearAnimating);
        clearAnimating = setTimeout(() => {
          delete surface.dataset.animating;
        }, cssDuration('--cui-motion-duration-rise'));
      },
      {defer: true},
    ),
  );

  createEffect(
    on(
      changes,
      () => {
        const element = content();
        const start = before;
        before = undefined;
        animation?.cancel();
        animation = undefined;
        if (!element || !start) return;
        const rect = element.getBoundingClientRect();
        const scale = start.size / fontSize(element);
        const x = start.rect.left - rect.left;
        const y = start.rect.top - rect.top;
        if (Math.abs(scale - 1) < 0.002 && Math.hypot(x, y) < 0.5) return;
        animation = element.animate(
          [
            {transform: `translate(${x}px, ${y}px) scale(${scale})`},
            {transform: 'none'},
          ],
          {
            duration: cssDuration('--cui-motion-duration-rise'),
            easing: cssValue('--cui-motion-ease-out'),
          },
        );
      },
      {defer: true},
    ),
  );
}

export function Frame(props: FrameProps) {
  let layer: HTMLDivElement | undefined;
  let content: HTMLDivElement | undefined;
  const fit = () => props.fit ?? 'contain';
  const overlay = children(() => props.overlay);

  createFitMotion(
    () => (fit() === 'contain' ? layer : undefined),
    () => content,
    () => [props.size, props.content.width, props.content.height],
  );

  return (
    <div
      class={props.class ? `${styles.frame} ${props.class}` : styles.frame}
      data-fit={fit()}
      style={{
        '--frame-background': props.background,
        '--content-width': props.content.width,
        '--content-height': props.content.height,
        '--frame-ratio': props.size
          ? props.size.width / props.size.height
          : undefined,
        '--frame-cap': props.maxScale ?? (fit() === 'contain' ? 1.18 : 1),
        '--frame-padding': `${props.padding ?? 32}px`,
      }}
    >
      <div
        ref={layer}
        class={styles.layer}
        data-ratio={props.size ? '' : undefined}
      >
        <div ref={content} class={styles.content}>
          {props.children}
        </div>
        <Show when={overlay()}>
          <div class={styles.overlay}>{overlay()}</div>
        </Show>
      </div>
    </div>
  );
}
