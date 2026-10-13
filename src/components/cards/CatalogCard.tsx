import { clsx } from 'clsx';
import type { HTMLAttributes, ReactNode } from 'react';

import { Button } from '../buttons';
import { Text } from '../typography';
import { UserBox } from '../user/UserBox';
import type { UserProfileExpertIconVariant } from '../user/UserProfileExpertIcon';

import { CardFooterStat } from './CardFooterStat';

import styles from './CatalogCard.module.scss';

export interface CatalogCardProps extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'title'> {
  userName: ReactNode;
  avatarVariant?: UserProfileExpertIconVariant;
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
  avatarVariant,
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
        <UserBox className={styles.user} size="s" userName={userName} avatarVariant={avatarVariant} />

        <Text.Contents.Title.S as="h3" align="start" className={styles.title} lineClamp={titleLineClamp}>
          {title}
        </Text.Contents.Title.S>
      </div>

      <div className={styles.bottom}>
        <div className={styles.reactbar}>
          <div className={styles.react}>
            <CardFooterStat type="like" count={likeCount} onClick={onLikeClick} />
            {hasMoreReactions && (
              <Text.Contents.Title.S as="span" aria-hidden>
                ...
              </Text.Contents.Title.S>
            )}
          </div>

          <CardFooterStat type="comments" count={commentCount} onClick={onCommentsClick} />
        </div>

        <Button
          className={styles.action}
          variant="main"
          size="l"
          disabled={actionDisabled}
          onClick={onActionClick}
        >
          {actionLabel}
        </Button>
      </div>
    </article>
  );
};
