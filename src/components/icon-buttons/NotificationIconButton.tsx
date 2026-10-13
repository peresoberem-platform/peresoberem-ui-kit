import { clsx } from 'clsx';
import type { ButtonHTMLAttributes } from 'react';
import { forwardRef } from 'react';

import { Icon } from '../../icons';

import { BaseIconButton } from './BaseIconButton';

import styles from './IconCircleButton.module.scss';

export type NotificationIconButtonVariant =
  | 'emerald40Filled'
  | 'grey40Filled'
  | 'white40Outline'
  | 'white40OutlineInset'
  | 'emerald40FilledInset'
  | 'warning20Filled'
  | 'white20Glyph'
  | 'grey20Filled'
  | 'emerald20Filled';

const variantClass: Record<NotificationIconButtonVariant, string> = {
  emerald40Filled: styles.emerald40Filled,
  grey40Filled: styles.grey40Filled,
  white40Outline: styles.white40Outline,
  white40OutlineInset: styles.white40OutlineInset,
  emerald40FilledInset: styles.emerald40FilledInset,
  warning20Filled: styles.warning20Filled,
  white20Glyph: styles.white20Glyph,
  grey20Filled: styles.grey20Filled,
  emerald20Filled: styles.emerald20Filled,
};

export interface NotificationIconButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  variant?: NotificationIconButtonVariant;
}

export const NotificationIconButton = forwardRef<HTMLButtonElement, NotificationIconButtonProps>(
  function NotificationIconButton(
    { variant = 'emerald40Filled', className, 'aria-label': ariaLabel = 'Уведомления', ...rest },
    ref,
  ) {
    const isSmall =
      variant === 'warning20Filled' ||
      variant === 'white20Glyph' ||
      variant === 'grey20Filled' ||
      variant === 'emerald20Filled';

    const useLineIcon = variant === 'white40Outline' || variant === 'white40OutlineInset';

    return (
      <BaseIconButton
        ref={ref}
        className={clsx(styles.button, variantClass[variant], className)}
        aria-label={ariaLabel}
        glyphClassName={styles.icon}
        glyph={
          isSmall ? (
            <Icon.Notification size={20} variant="full" />
          ) : useLineIcon ? (
            <Icon.Notification size={40} variant="line" width={34} height={34} />
          ) : (
            <Icon.Notification size={40} variant="full" width={36} height={36} />
          )
        }
        {...rest}
      />
    );
  },
);
