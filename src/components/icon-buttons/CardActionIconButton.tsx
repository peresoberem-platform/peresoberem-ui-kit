import { clsx } from 'clsx';
import type { ButtonHTMLAttributes } from 'react';
import { forwardRef } from 'react';

import { Icon } from '../../icons';

import { BaseIconButton } from './BaseIconButton';

import styles from './CardActionIconButton.module.scss';

export type CardActionIconId = 'favorite' | 'like' | 'dislike' | 'doubleLike' | 'comments' | 'edit';
export type CardActionIconVariant = 'base' | 'hover' | 'touched';

export interface CardActionIconButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  icon: CardActionIconId;
  variant?: CardActionIconVariant;
}

function resolveTouchedClass(icon: CardActionIconId): string {
  if (icon === 'favorite') return styles.stateTouchedTransparent;
  if (icon === 'comments') return styles.stateTouchedYellow;
  if (icon === 'edit') return styles.stateHover;
  return styles.stateTouchedDark;
}

export const CardActionIconButton = forwardRef<HTMLButtonElement, CardActionIconButtonProps>(
  function CardActionIconButton(
    { icon, variant = 'base', className, 'aria-label': ariaLabel, ...rest },
    ref,
  ) {
    const variantClass =
      variant === 'hover'
        ? styles.stateHover
        : variant === 'touched'
          ? resolveTouchedClass(icon)
          : styles.stateBase;

    const isFavoriteTouched = icon === 'favorite' && variant === 'touched';

    return (
      <BaseIconButton
        ref={ref}
        className={clsx(styles.root, variantClass, className)}
        aria-label={ariaLabel ?? icon}
        glyphClassName={clsx(
          styles.glyph,
          isFavoriteTouched && styles.glyphNative,
          icon === 'dislike' && styles.dislikeGlyph,
        )}
        glyph={
          icon === 'favorite' ? (
            <Icon.Favorite size={20} variant={isFavoriteTouched ? 'color' : 'line'} />
          ) : icon === 'like' || icon === 'dislike' ? (
            <Icon.Like size={20} variant="line" />
          ) : icon === 'doubleLike' ? (
            <Icon.Doublelike size={20} variant="line" />
          ) : icon === 'comments' ? (
            <Icon.Comments size={20} variant="line" />
          ) : (
            <Icon.Edit size={20} variant="line" />
          )
        }
        {...rest}
      />
    );
  },
);
