import type { ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './BasicButton.module.css';

export type BasicButtonVariant = 'main' | 'light' | 'white' | 'black' | 'grey';
export type BasicButtonSize = '40x18' | '30x18' | '30x15' | '25x15';

export interface BasicButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  variant?: BasicButtonVariant;
  size?: BasicButtonSize;
  children: ReactNode;
}

export const BasicButton = ({
  variant = 'main',
  size = '40x18',
  children,
  className,
  type = 'button',
  ...rest
}: BasicButtonProps) => (
  <button
    type={type}
    className={[styles.button, styles[`size-${size}`], styles[variant], className]
      .filter(Boolean)
      .join(' ')}
    {...rest}
  >
    {children}
  </button>
);
