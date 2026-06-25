import { clsx } from 'clsx';
import { IconComments20PxLine, IconDoublelike20PxLine, IconEdit20PxLine, IconFavorite20PxColor, IconFavorite20PxLine, IconLike20PxLine } from '../../icons';

import styles from './CardActionIconButton.module.css';

export type CardActionIconType = 'favorite' | 'like' | 'dislike' | 'doubleLike' | 'comments' | 'edit';
export type CardActionIconState = 'base' | 'hover' | 'touched';

export interface CardActionIconButtonProps {
  type: CardActionIconType;
  state?: CardActionIconState;
  className?: string;
  disabled?: boolean;
  title?: string;
  'aria-label'?: string;
  onClick?: () => void;
}

function resolveTouchedClass(type: CardActionIconType): string {
  if (type === 'favorite') return styles.stateTouchedTransparent;
  if (type === 'comments') return styles.stateTouchedYellow;
  if (type === 'edit') return styles.stateHover;
  return styles.stateTouchedDark;
}

export const CardActionIconButton = ({
  type,
  state = 'base',
  className,
  disabled,
  title,
  'aria-label': ariaLabel,
  onClick,
}: CardActionIconButtonProps) => {
  const stateClass =
    state === 'hover' ? styles.stateHover : state === 'touched' ? resolveTouchedClass(type) : styles.stateBase;

  const isFavoriteTouched = type === 'favorite' && state === 'touched';
  const FavoriteIcon = isFavoriteTouched ? IconFavorite20PxColor : IconFavorite20PxLine;

  return (
    <button
      type="button"
      className={clsx(styles.root, stateClass, className)}
      disabled={disabled}
      title={title}
      aria-label={ariaLabel ?? type}
      onClick={onClick}
    >
      <span
        className={[
          styles.glyph,
          isFavoriteTouched && styles.glyphNative,
          type === 'dislike' ? styles.dislikeGlyph : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {type === 'favorite' ? (
          <FavoriteIcon width={20} height={20} aria-hidden />
        ) : type === 'like' || type === 'dislike' ? (
          <IconLike20PxLine width={20} height={20} aria-hidden />
        ) : type === 'doubleLike' ? (
          <IconDoublelike20PxLine width={20} height={20} aria-hidden />
        ) : type === 'comments' ? (
          <IconComments20PxLine width={20} height={20} aria-hidden />
        ) : (
          <IconEdit20PxLine width={20} height={20} aria-hidden />
        )}
      </span>
    </button>
  );
};
