import { Button as ButtonPrimitive } from '@base-ui/react/button';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';
import { tv } from 'tailwind-variants';

import { buttonDisabledOutline, buttonPress, buttonReset } from '../../styles/button';

export type MixButtonVariant = 'main' | 'yellow' | 'light' | 'white' | 'black' | 'grey';
export type MixButtonSize = 'lg' | 'md' | 'sm';

export interface MixButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  variant?: MixButtonVariant;
  size?: MixButtonSize;
  icon?: ReactNode;
  children: ReactNode;
}

const mixButton = tv({
  extend: buttonReset,
  base: [
    buttonDisabledOutline(),
    'box-border w-[120px] h-[30px] gap-[5px] px-[10px] border-[1.5px] border-transparent rounded-base',
    'font-card text-[15px] font-normal leading-none whitespace-nowrap normal-case',
  ],
  variants: {
    size: {
      lg: 'w-[160px] h-10 text-[18px]',
      md: 'w-[120px] h-[30px] text-[15px]',
      sm: 'w-[120px] h-5 text-[15px]',
    },
    variant: {
      main: [buttonPress(), 'bg-general-grey-light text-general-black'],
      yellow: [buttonPress(), 'bg-general-yellow text-general-black'],
      light: [buttonPress(), 'bg-general-yellow-light text-general-black'],
      white: [buttonPress(), 'bg-general-white text-general-black'],
      black: [buttonPress({ shadow: 'onDark' }), 'bg-general-black text-general-white'],
      grey: [buttonPress({ shadow: 'onGrey' }), 'bg-general-grey text-general-white'],
    },
    withIcon: {
      true: 'justify-start pl-0',
      false: '',
    },
  },
  defaultVariants: { size: 'md', variant: 'main', withIcon: false },
});

const mixIcon = tv({
  base: 'inline-flex shrink-0 items-center justify-center aspect-square leading-none',
  variants: {
    size: {
      lg: 'h-10 text-[40px]',
      md: 'h-[30px] text-[30px]',
      sm: 'h-5 text-[20px]',
    },
  },
  defaultVariants: { size: 'md' },
});

export const MixButton = forwardRef<HTMLButtonElement, MixButtonProps>(function MixButton(
  { variant = 'main', size = 'md', icon, children, className, type = 'button', ...rest },
  ref,
) {
  return (
    <ButtonPrimitive
      ref={ref}
      type={type}
      className={mixButton({ variant, size, withIcon: icon != null, className })}
      {...rest}
    >
      {icon != null ? <span className={mixIcon({ size })}>{icon}</span> : null}
      {children}
    </ButtonPrimitive>
  );
});
