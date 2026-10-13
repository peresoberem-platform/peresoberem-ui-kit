import { clsx } from 'clsx';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';

import { BaseButton } from './BaseButton';

import styles from './TopButton.module.scss';

export type TopButtonVariant = 'white' | 'yellow' | 'emerald';

export type TopButtonProps = {
  variant?: TopButtonVariant;
  children?: ReactNode;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>;

const variantClass: Record<TopButtonVariant, string> = {
  white: styles.white,
  yellow: styles.yellow,
  emerald: styles.emerald,
};

export const TopButton = forwardRef<HTMLButtonElement, TopButtonProps>(function TopButton(
  { variant = 'white', children, className, ...rest },
  ref,
) {
  return (
    <BaseButton ref={ref} className={clsx(styles.root, variantClass[variant], className)} {...rest}>
      {children}
    </BaseButton>
  );
});
