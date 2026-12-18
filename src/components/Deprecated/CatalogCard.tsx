import { clsx } from 'clsx';
import type { HTMLAttributes, ReactNode } from 'react';

import { Button } from '../Inputs/Button';
import { Text } from './Text';
import { UserBox } from '../Utils/UserBox';

import { CardFooterStat } from './CardFooterStat';

import styles from './CatalogCard.module.scss';

export interface CatalogCardProps extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'title'> {
  userName: ReactNode;
  title: ReactNode;

  titleLineClamp?: number;
  likeCount?: number;
  commentCount?: number;
  onLikeClick?: () => void;
  onCommentsClick?: () => void;

  hasMoreReactions?: boolean;
  actionLabel?: ReactNode;
  onActionClick?: () => void;
  actionDisabled?: boolean;
}

export const CatalogCard = ({
  userName,
  title,
  titleLineClamp,
  likeCount = 0,
  commentCount = 0,
  onLikeClick,
  onCommentsClick,
  hasMoreReactions = false,
  actionLabel = 'К проблеме',
  onActionClick,
  actionDisabled,
  className,
  ...rest
}: CatalogCardProps) => {
  return (
    <article className={clsx(styles.root, className)} {...rest}>
      <div className={styles.top}>
        <UserBox className={styles.user} size="sm" name={userName} />

        <Text variant="titleS" as="h3" align="start" className={styles.title} lineClamp={titleLineClamp}>
          {title}
        </Text>
      </div>

      <div className={styles.bottom}>
        <div className={styles.reactbar}>
          <div className={styles.react}>
            <CardFooterStat type="like" count={likeCount} onClick={onLikeClick} />
            {hasMoreReactions && (
              <Text variant="titleS" as="span" aria-hidden>
                ...
              </Text>
            )}
          </div>

          <CardFooterStat type="comments" count={commentCount} onClick={onCommentsClick} />
        </div>

        <Button
          className={styles.action}
          variant="main"
          size="md"
          disabled={actionDisabled}
          onClick={onActionClick}
        >
          {actionLabel}
        </Button>
      </div>
    </article>
  );
};
