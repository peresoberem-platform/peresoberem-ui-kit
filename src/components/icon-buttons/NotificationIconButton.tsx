import { clsx } from 'clsx';
import {
  IconNotification20PxFull,
  IconNotification40PxFull,
  IconNotification40PxLine,
} from '../../icons';

import styles from './IconCircleButton.module.scss';

/**
 * Девять визуальных вариантов из Figma (file j4t44GAv6poVXMHwkF4VNt), node-id по порядку ссылок:
 * emerald40Filled 4747:168763, grey40Filled 168775, white40Outline 168769,
 * white40OutlineInset 168772, emerald40FilledInset 168766,
 * warning20Filled 168784, white20Glyph 168787, grey20Filled 168829, emerald20Filled 168781.
 *
 * Состояния в макете (подписи 4745:168733 … 168739): Base, Hover, Touched, TouchHover, Disactive, Other colors —
 * в коде: обычный вид, :hover, :active, :active:hover, :disabled, и вариант warning20Filled.
 */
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

export interface NotificationIconButtonProps {
  variant?: NotificationIconButtonVariant;
  className?: string;
  disabled?: boolean;
  title?: string;
  'aria-label'?: string;
  onClick?: () => void;
}

export const NotificationIconButton = ({
  variant = 'emerald40Filled',
  className,
  disabled,
  title,
  'aria-label': ariaLabel = 'Уведомления',
  onClick,
}: NotificationIconButtonProps) => {
  const isSmall =
    variant === 'warning20Filled' ||
    variant === 'white20Glyph' ||
    variant === 'grey20Filled' ||
    variant === 'emerald20Filled';

  const useLineIcon = variant === 'white40Outline' || variant === 'white40OutlineInset';

  return (
    <button
      type="button"
      className={clsx(styles.button, variantClass[variant], className)}
      disabled={disabled}
      title={title}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      <span className={styles.icon}>
        {isSmall ? (
          <IconNotification20PxFull size={20} aria-hidden />
        ) : useLineIcon ? (
          <IconNotification40PxLine size={34} aria-hidden />
        ) : (
          <IconNotification40PxFull size={36} aria-hidden />
        )}
      </span>
    </button>
  );
};
