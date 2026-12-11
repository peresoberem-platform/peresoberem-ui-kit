import { clsx } from 'clsx';
import type { ButtonHTMLAttributes } from 'react';
import { forwardRef } from 'react';

import NotificationFullIcon from '../../icons/NotificationFull';
import NotificationIcon from '../../icons/Notification';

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
    const useLineIcon = variant === 'white40Outline' || variant === 'white40OutlineInset';

    return (
      <BaseIconButton
        ref={ref}
        className={clsx(styles.button, variantClass[variant], className)}
        aria-label={ariaLabel}
        glyphClassName={styles.icon}
        glyph={useLineIcon ? <NotificationIcon /> : <NotificationFullIcon />}
        {...rest}
      />
    );
  },
);
