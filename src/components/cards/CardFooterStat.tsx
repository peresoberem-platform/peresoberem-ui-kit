import { clsx } from 'clsx';
import type { ReactNode } from 'react';

import { Icon } from '../../icons';
import { Text } from '../typography';

import styles from './CardFooterStat.module.scss';

export type CardFooterStatType = 'like' | 'doubleLike' | 'dislike' | 'comments';

const statIcon: Record<CardFooterStatType, ReactNode> = {
  like: <Icon.Like variant="line" size={20} className={styles.icon} />,
  doubleLike: <Icon.Doublelike variant="line" size={20} className={styles.icon} />,
  dislike: <Icon.Dislike variant="line" size={20} className={styles.icon} />,
  comments: <Icon.Comments variant="line" size={20} className={styles.icon} />,
};

const statLabel: Record<CardFooterStatType, string> = {
  like: 'Нравится',
  doubleLike: 'Очень нравится',
  dislike: 'Не нравится',
  comments: 'Комментарии',
};

export interface CardFooterStatProps {
  type: CardFooterStatType;
  count: number;
  /** Подпись для скринридера вместо стандартной */
  label?: string;
  onClick?: () => void;
  className?: string;
}

/**
 * Счётчик реакции карточки (Figma: 4997:49369).
 * У `comments` счётчик стоит перед иконкой, у остальных — после.
 */
export const CardFooterStat = ({ type, count, label, onClick, className }: CardFooterStatProps) => {
  const ariaLabel = `${label ?? statLabel[type]}: ${count}`;
  const isComments = type === 'comments';

  const content = (
    <>
      {!isComments && statIcon[type]}
      <Text.Contents.Title.S as="span">{count}</Text.Contents.Title.S>
      {isComments && statIcon[type]}
    </>
  );

  const rootClassName = clsx(styles.root, isComments && styles.comments, onClick != null && styles.button, className);

  if (onClick == null) {
    return (
      <span className={rootClassName} role="img" aria-label={ariaLabel}>
        {content}
      </span>
    );
  }

  return (
    <button type="button" className={rootClassName} aria-label={ariaLabel} onClick={onClick}>
      {content}
    </button>
  );
};
