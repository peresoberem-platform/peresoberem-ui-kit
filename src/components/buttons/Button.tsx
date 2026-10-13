import { clsx } from 'clsx';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';

import { BaseButton } from './BaseButton';

import styles from './Button.module.scss';

export type ButtonVariant = 'main' | 'light' | 'white' | 'black' | 'grey' | 'emerald';
export type ButtonSize = 'xl' | 'l' | 'm' | 's';

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'main', size = 'xl', children, className, ...rest },
  ref,
) {
  return (
    <BaseButton
      ref={ref}
      className={clsx(styles.button, styles[`size-${size}`], styles[variant], className)}
      {...rest}
    >
      {children}
    </BaseButton>
  );
});
