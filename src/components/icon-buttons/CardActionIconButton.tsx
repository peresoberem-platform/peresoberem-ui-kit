import { clsx } from 'clsx';
import { Icon } from '../../icons';

import styles from './CardActionIconButton.module.scss';

export type CardActionIconId = 'favorite' | 'like' | 'dislike' | 'doubleLike' | 'comments' | 'edit';
export type CardActionIconVariant = 'base' | 'hover' | 'touched';

export interface CardActionIconButtonProps {
  icon: CardActionIconId;
  variant?: CardActionIconVariant;
  className?: string;
  disabled?: boolean;
  title?: string;
  'aria-label'?: string;
  onClick?: () => void;
}

function resolveTouchedClass(icon: CardActionIconId): string {
  if (icon === 'favorite') return styles.stateTouchedTransparent;
  if (icon === 'comments') return styles.stateTouchedYellow;
  if (icon === 'edit') return styles.stateHover;
  return styles.stateTouchedDark;
}

export const CardActionIconButton = ({
  icon,
  variant = 'base',
  className,
  disabled,
  title,
  'aria-label': ariaLabel,
  onClick,
}: CardActionIconButtonProps) => {
  const variantClass =
    variant === 'hover' ? styles.stateHover : variant === 'touched' ? resolveTouchedClass(icon) : styles.stateBase;

  const isFavoriteTouched = icon === 'favorite' && variant === 'touched';

  return (
    <button
      type="button"
      className={clsx(styles.root, variantClass, className)}
      disabled={disabled}
      title={title}
      aria-label={ariaLabel ?? icon}
      onClick={onClick}
    >
      <span
        className={clsx(styles.glyph, isFavoriteTouched && styles.glyphNative, icon === 'dislike' && styles.dislikeGlyph)}
      >
        {icon === 'favorite' ? (
          <Icon.Favorite size={20} variant={isFavoriteTouched ? 'color' : 'line'} aria-hidden />
        ) : icon === 'like' || icon === 'dislike' ? (
          <Icon.Like size={20} variant="line" aria-hidden />
        ) : icon === 'doubleLike' ? (
          <Icon.Doublelike size={20} variant="line" aria-hidden />
        ) : icon === 'comments' ? (
          <Icon.Comments size={20} variant="line" aria-hidden />
        ) : (
          <Icon.Edit size={20} variant="line" aria-hidden />
        )}
      </span>
    </button>
  );
};
