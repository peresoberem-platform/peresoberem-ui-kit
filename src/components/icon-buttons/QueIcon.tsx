import { clsx } from 'clsx';
import type { ButtonHTMLAttributes } from 'react';
import { forwardRef } from 'react';

import { Icon } from '../../icons';

import { BaseIconButton } from './BaseIconButton';

import styles from './QueIcon.module.scss';

export type QueIconStyle = 'line' | 'stroke';
export type QueIconVariant = 'base' | 'inactive';

const variantClass: Record<QueIconVariant, string> = {
  base: styles.stateBase,
  inactive: styles.stateInactive,
};

export interface QueIconProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  icon?: QueIconStyle;
  variant?: QueIconVariant;
}

export const QueIcon = forwardRef<HTMLButtonElement, QueIconProps>(function QueIcon(
  { icon = 'line', variant = 'base', className, disabled, 'aria-label': ariaLabel = 'que', ...rest },
  ref,
) {
  return (
    <BaseIconButton
      ref={ref}
      className={clsx(styles.root, variantClass[variant], className)}
      disabled={disabled ?? variant === 'inactive'}
      aria-label={ariaLabel}
      glyphClassName={styles.glyph}
      glyph={<Icon.Que size={40} variant={icon} />}
      {...rest}
    />
  );
});
