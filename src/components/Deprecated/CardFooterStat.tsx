import { clsx } from 'clsx';
import type { ReactNode } from 'react';

import CommentsIcon from '../../icons/Comments';
import DislikeIcon from '../../icons/Dislike';
import DoublelikeIcon from '../../icons/Doublelike';
import LikeIcon from '../../icons/Like';
import { CardText } from './CardText';

import styles from './CardFooterStat.module.scss';

export type CardFooterStatType = 'like' | 'doubleLike' | 'dislike' | 'comments';

const statIcon: Record<CardFooterStatType, ReactNode> = {
  like: <LikeIcon className={styles.icon} style={{ width: 20, height: 20 }} />,
  doubleLike: <DoublelikeIcon className={styles.icon} style={{ width: 20, height: 20 }} />,
  dislike: <DislikeIcon className={styles.icon} style={{ width: 20, height: 20 }} />,
  comments: <CommentsIcon className={styles.icon} style={{ width: 20, height: 20 }} />,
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

  label?: string;
  onClick?: () => void;
  className?: string;
}

export const CardFooterStat = ({ type, count, label, onClick, className }: CardFooterStatProps) => {
  const ariaLabel = `${label ?? statLabel[type]}: ${count}`;
  const isComments = type === 'comments';

  const content = (
    <>
      {!isComments && statIcon[type]}
      <CardText variant="titleS" as="span">{count}</CardText>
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
