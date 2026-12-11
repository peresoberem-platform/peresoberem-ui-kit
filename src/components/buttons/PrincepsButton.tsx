import { clsx } from 'clsx';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';

import { BaseButton } from './BaseButton';

import styles from './PrincepsButton.module.scss';

export type PrincepsButtonVariant = 'main' | 'attribute' | 'solution';

export interface PrincepsButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  variant?: PrincepsButtonVariant;
  halfSize?: boolean;
  children: ReactNode;
}

export const PrincepsButton = forwardRef<HTMLButtonElement, PrincepsButtonProps>(
  function PrincepsButton(
    { variant = 'main', halfSize = false, children, className, ...rest },
    ref,
  ) {
    return (
      <BaseButton
        ref={ref}
        className={clsx(styles.button, styles[variant], halfSize && styles.half, className)}
        {...rest}
      >
        {children}
      </BaseButton>
    );
  },
);
