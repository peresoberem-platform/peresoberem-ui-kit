import { Button as ButtonPrimitive } from '@base-ui/react/button';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';

import { textButton } from '../../styles/button';

export type ButtonVariant = 'main' | 'light' | 'white' | 'black' | 'grey';
export type ButtonSize = 'lg' | 'md' | 'sm' | 'xs';

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  fixedSize?: boolean;
  children: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'main',
    size = 'md',
    fullWidth = false,
    fixedSize = false,
    children,
    className,
    type = 'button',
    ...rest
  },
  ref,
) {
  return (
    <ButtonPrimitive
      ref={ref}
      type={type}
      className={textButton({ variant, size, fixedSize, fullWidth, className })}
      {...rest}
    >
      {children}
    </ButtonPrimitive>
  );
});
