import { clsx } from 'clsx';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';

import { BaseButton } from './BaseButton';

import styles from './ScrollTopButton.module.scss';

export type ScrollTopButtonVariant = 'white' | 'yellow' | 'emerald';

export type ScrollTopButtonProps = {
  variant?: ScrollTopButtonVariant;
  children?: ReactNode;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>;

const variantClass: Record<ScrollTopButtonVariant, string> = {
  white: styles.white,
  yellow: styles.yellow,
  emerald: styles.emerald,
};

export const ScrollTopButton = forwardRef<HTMLButtonElement, ScrollTopButtonProps>(function ScrollTopButton(
  { variant = 'white', children, className, ...rest },
  ref,
) {
  return (
    <BaseButton ref={ref} className={clsx(styles.root, variantClass[variant], className)} {...rest}>
      {children}
    </BaseButton>
  );
});
