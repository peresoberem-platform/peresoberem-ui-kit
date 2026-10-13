import { clsx } from 'clsx';
import type { ButtonHTMLAttributes } from 'react';
import { forwardRef } from 'react';

import { Icon } from '../../icons';

import { BaseIconButton } from './BaseIconButton';

import styles from './CloseCircleButton.module.scss';

export type CloseCircleButtonVariant = 'default' | 'touched' | 'white';

const variantClass: Record<CloseCircleButtonVariant, string | undefined> = {
  default: undefined,
  touched: styles.touched,
  white: styles.white,
};

export interface CloseCircleButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  variant?: CloseCircleButtonVariant;
}

export const CloseCircleButton = forwardRef<HTMLButtonElement, CloseCircleButtonProps>(
  function CloseCircleButton(
    { variant = 'default', className, 'aria-label': ariaLabel = 'Закрыть', ...rest },
    ref,
  ) {
    return (
      <BaseIconButton
        ref={ref}
        className={clsx(styles.root, variantClass[variant], className)}
        aria-label={ariaLabel}
        glyphClassName={styles.glyph}
        glyph={<Icon.Close size={40} variant="line" />}
        {...rest}
      />
    );
  },
);
