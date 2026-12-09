import { clsx } from 'clsx';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';

import { BaseButton } from './BaseButton';

import styles from './Button.module.scss';

export type ButtonVariant = 'main' | 'light' | 'white' | 'black' | 'grey' | 'emerald' | 'attr' | 'solution';
export type ButtonSize = 'xl' | 'l' | 'm' | 's';
export type ButtonWidth = 'full' | 'half';

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  width?: ButtonWidth;
  children: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'main', size = 'xl', width, children, className, ...rest },
  ref,
) {
  const action = width != null || variant === 'attr' || variant === 'solution';

  return (
    <BaseButton
      ref={ref}
      className={clsx(
        styles.button,
        styles[`size-${size}`],
        action && styles.action,
        width != null && styles[`width-${width}-${size}`],
        styles[variant],
        className,
      )}
      {...rest}
    >
      {children}
    </BaseButton>
  );
});
