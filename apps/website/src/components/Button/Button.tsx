import {buttonStyleProps, type ButtonStyleOptions} from '@codeui/styles/button';
import {iconButtonStyleProps} from '@codeui/styles/iconbutton';
import {type JSX, splitProps} from 'solid-js';
import {Dynamic} from 'solid-js/web';

export type ButtonProps = Omit<ButtonStyleOptions, 'class'> & {
  class?: string;
  icon?: boolean;
  href?: string;
  external?: boolean;
  children?: JSX.Element;
} & Omit<JSX.HTMLAttributes<HTMLElement>, 'class' | 'children' | 'ref'>;

export function Button(props: ButtonProps) {
  const [own, rest] = splitProps(props, [
    'size',
    'variant',
    'ghost',
    'block',
    'pill',
    'class',
    'icon',
    'href',
    'external',
    'children',
  ]);
  const appearance = () => {
    const options = {
      size: own.size,
      variant: own.variant,
      ghost: own.ghost,
      block: own.block,
      pill: own.pill,
      class: own.class,
    };
    return own.icon ? iconButtonStyleProps(options) : buttonStyleProps(options);
  };

  return (
    <Dynamic
      component={own.href ? 'a' : 'button'}
      type={own.href ? undefined : 'button'}
      href={own.href}
      target={own.external ? '_blank' : undefined}
      rel={own.external ? 'noopener' : undefined}
      {...appearance()}
      {...rest}
    >
      {own.children}
    </Dynamic>
  );
}
