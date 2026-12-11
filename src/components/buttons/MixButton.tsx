import { clsx } from 'clsx';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';

import { BaseButton } from './BaseButton';

import styles from './MixButton.module.scss';

export type MixButtonVariant = 'main' | 'yellow' | 'light' | 'white' | 'black' | 'grey';
export type MixButtonSize = 'lg' | 'md' | 'sm';

export interface MixButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  variant?: MixButtonVariant;
  size?: MixButtonSize;
  icon?: ReactNode;
  children: ReactNode;
}

export const MixButton = forwardRef<HTMLButtonElement, MixButtonProps>(function MixButton(
  { variant = 'main', size = 'md', icon, children, className, ...rest },
  ref,
) {
  return (
    <BaseButton
      ref={ref}
      className={clsx(
        styles.button,
        styles[`size-${size}`],
        styles[variant],
        icon != null && styles.withIcon,
        className,
      )}
      {...rest}
    >
      {icon != null ? <span className={styles.icon}>{icon}</span> : null}
      {children}
    </BaseButton>
  );
});
