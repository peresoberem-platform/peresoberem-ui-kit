import { clsx } from 'clsx';
import type { ButtonHTMLAttributes } from 'react';
import { forwardRef } from 'react';

import CommentsIcon from '../../icons/Comments';
import DoublelikeIcon from '../../icons/Doublelike';
import EditIcon from '../../icons/Edit';
import FavoriteColorIcon from '../../icons/FavoriteColor';
import FavoriteIcon from '../../icons/Favorite';
import LikeIcon from '../../icons/Like';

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
                <FavoriteIcon />
              </span>
              <span className={styles.glyphPressed}>
                <FavoriteColorIcon />
              </span>
            </>
          ) : icon === 'like' || icon === 'dislike' ? (
            <LikeIcon />
          ) : icon === 'doubleLike' ? (
            <DoublelikeIcon />
          ) : icon === 'comments' ? (
            <CommentsIcon />
          ) : (
            <EditIcon />
          )
        }
        {...rest}
      />
    );
  },
);
