import { clsx } from 'clsx';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './BasicButton.module.css';

export type BasicButtonVariant = 'main' | 'light' | 'white' | 'black' | 'grey';
export type BasicButtonSize = 'xl' | 'l' | 'm' | 's';

export interface BasicButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  variant?: BasicButtonVariant;
  size?: BasicButtonSize;
  children: ReactNode;
}

export const BasicButton = ({
  variant = 'main',
  size = 'xl',
  children,
  className,
  type = 'button',
  ...rest
}: BasicButtonProps) => (
  <button
    type={type}
    className={clsx(styles.button, styles[`size-${size}`], styles[variant], className)}
    {...rest}
  >
    {children}
  </button>
);
