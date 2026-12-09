import { clsx } from 'clsx';
import type { ButtonHTMLAttributes } from 'react';
import { forwardRef } from 'react';

import { Icon } from '../../icons';

import { BaseIconButton } from './BaseIconButton';

import styles from './CardActionIconButton.module.scss';

export type CardActionIconId = 'favorite' | 'like' | 'dislike' | 'doubleLike' | 'comments' | 'edit';

export interface CardActionIconButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  icon: CardActionIconId;
}

export const CardActionIconButton = forwardRef<HTMLButtonElement, CardActionIconButtonProps>(
  function CardActionIconButton(
    { icon, className, 'aria-label': ariaLabel, ...rest },
    ref,
  ) {
    return (
      <BaseIconButton
        ref={ref}
        className={clsx(
          styles.root,
          styles.stateBase,
          icon === 'favorite' && styles.favorite,
          icon === 'comments' && styles.comments,
          icon === 'edit' && styles.edit,
          className,
        )}
        aria-label={ariaLabel ?? icon}
        glyphClassName={clsx(styles.glyph, icon === 'dislike' && styles.dislikeGlyph)}
        glyph={
          icon === 'favorite' ? (
            <>
              <span className={styles.glyphRest}>
                <Icon.Favorite size={20} variant="line" />
              </span>
              <span className={styles.glyphPressed}>
                <Icon.Favorite size={20} variant="color" />
              </span>
            </>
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
