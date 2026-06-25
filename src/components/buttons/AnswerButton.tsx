import { clsx } from 'clsx';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './AnswerButton.module.css';

export type AnswerButtonBackground = 'white' | 'color';
export type AnswerButtonVariant = 'ok' | 'no' | 'skip' | 'all';
export type AnswerButtonSize = 'big' | 'medium' | 'small';

export interface AnswerButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  background?: AnswerButtonBackground;
  variant?: AnswerButtonVariant;
  size?: AnswerButtonSize;
  children: ReactNode;
}

export const AnswerButton = ({
  background = 'white',
  variant = 'ok',
  size = 'medium',
  children,
  className,
  disabled,
  type = 'button',
  ...rest
}: AnswerButtonProps) => {
  const variantKey = disabled ? `${background}-locked` : `${background}-${variant}`;

  return (
    <button
      type={type}
      className={clsx(styles.button, styles[`size-${size}`], styles[variantKey], className)}
      disabled={disabled}
      {...rest}
    >
      {children}
    </button>
  );
};
