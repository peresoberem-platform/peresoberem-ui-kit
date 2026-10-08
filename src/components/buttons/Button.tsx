import { clsx } from 'clsx';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './Button.module.scss';

export type ButtonVariant = 'main' | 'light' | 'white' | 'black' | 'grey' | 'emerald';
export type ButtonSize = 'xl' | 'l' | 'm' | 's';

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export const Button = ({
  variant = 'main',
  size = 'xl',
  children,
  className,
  type = 'button',
  ...rest
}: ButtonProps) => (
  <button
    type={type}
    className={clsx(styles.button, styles[`size-${size}`], styles[variant], className)}
    {...rest}
  >
    {children}
  </button>
);
