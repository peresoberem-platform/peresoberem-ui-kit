import { clsx } from 'clsx';
import { IconComments20PxLine, IconDoublelike20PxLine, IconEdit20PxLine, IconFavorite20PxColor, IconFavorite20PxLine, IconLike20PxLine } from '../../icons';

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
  const FavoriteIcon = isFavoriteTouched ? IconFavorite20PxColor : IconFavorite20PxLine;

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
          <FavoriteIcon width={20} height={20} aria-hidden />
        ) : icon === 'like' || icon === 'dislike' ? (
          <IconLike20PxLine width={20} height={20} aria-hidden />
        ) : icon === 'doubleLike' ? (
          <IconDoublelike20PxLine width={20} height={20} aria-hidden />
        ) : icon === 'comments' ? (
          <IconComments20PxLine width={20} height={20} aria-hidden />
        ) : (
          <IconEdit20PxLine width={20} height={20} aria-hidden />
        )}
      </span>
    </button>
  );
};
