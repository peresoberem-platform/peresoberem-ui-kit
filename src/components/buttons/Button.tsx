import { clsx } from 'clsx';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';

import { BaseButton } from './BaseButton';

import styles from './Button.module.scss';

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
    ...rest
  },
  ref,
) {
  return (
    <BaseButton
      ref={ref}
      className={clsx(
        styles.button,
        styles[`size-${size}`],
        styles[variant],
        fixedSize && styles.fixed,
        fullWidth && styles.full,
        className,
      )}
      {...rest}
    >
      {children}
    </BaseButton>
  );
});
