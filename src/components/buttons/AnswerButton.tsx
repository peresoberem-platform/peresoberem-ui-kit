import { clsx } from 'clsx';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';

import { BaseButton } from './BaseButton';

import styles from './AnswerButton.module.scss';

export type AnswerButtonBackground = 'white' | 'color';
export type AnswerButtonVariant = 'ok' | 'no' | 'skip' | 'all';
export type AnswerButtonSize = 'l' | 'm' | 's';

export interface AnswerButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  background?: AnswerButtonBackground;
  variant?: AnswerButtonVariant;
  size?: AnswerButtonSize;
  children: ReactNode;
}

export const AnswerButton = forwardRef<HTMLButtonElement, AnswerButtonProps>(
  function AnswerButton(
    { background = 'white', variant = 'ok', size = 'm', children, className, disabled, ...rest },
    ref,
  ) {
    const variantKey = disabled ? `${background}-locked` : `${background}-${variant}`;

    return (
      <BaseButton
        ref={ref}
        className={clsx(styles.button, styles[`size-${size}`], styles[variantKey], className)}
        disabled={disabled}
        {...rest}
      >
        {children}
      </BaseButton>
    );
  },
);
