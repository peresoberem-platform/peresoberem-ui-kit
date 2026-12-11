import { clsx } from 'clsx';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';

import { BaseButton } from '../buttons/BaseButton';

import styles from './IconButton.module.scss';

export type IconButtonSize = 'lg' | 'md' | 'sm' | 'xs';
export type IconButtonVariant =
  | 'yellow'
  | 'white'
  | 'emerald'
  | 'light'
  | 'line'
  | 'blue'
  | 'blueLight';

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  size?: IconButtonSize;
  variant?: IconButtonVariant;
  icon: ReactNode;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { size = 'md', variant = 'yellow', icon, className, ...rest },
  ref,
) {
  return (
    <BaseButton
      ref={ref}
      className={clsx(styles.button, styles[`size-${size}`], styles[variant], className)}
      {...rest}
    >
      {icon}
    </BaseButton>
  );
});
