import { clsx } from 'clsx';
import type { HTMLAttributes, ReactNode } from 'react';

import { BasicButton } from '../buttons';
import { Text } from '../typography';
import { UserBox } from '../user/UserBox';
import type { UserProfileExpertIconVariant } from '../user/UserProfileExpertIcon';

import { CardFooterStat } from './CardFooterStat';

import styles from './CatalogCard.module.css';

export interface CatalogCardProps extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'title'> {
  userName: ReactNode;
  avatarVariant?: UserProfileExpertIconVariant;
  title: ReactNode;
  /** Обрезать заголовок до N строк */
  titleLineClamp?: number;
  likeCount?: number;
  commentCount?: number;
  onLikeClick?: () => void;
  onCommentsClick?: () => void;
  /** Многоточие после реакций — есть скрытые реакции (Figma: 6135:147264) */
  hasMoreReactions?: boolean;
  actionLabel?: ReactNode;
  onActionClick?: () => void;
  actionDisabled?: boolean;
}

/**
 * Карточка каталога (Figma: 6135:147335 — Property 1=Mian).
 */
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

        <BasicButton
          className={styles.action}
          variant="main"
          size="l"
          disabled={actionDisabled}
          onClick={onActionClick}
        >
          {actionLabel}
        </BasicButton>
      </div>
    </article>
  );
};
