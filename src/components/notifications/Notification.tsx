import type { ReactNode } from 'react';
import { clsx } from 'clsx';

import CommentsIcon from '../../icons/Comments';
import FavoriteColorIcon from '../../icons/FavoriteColor';
import FavoriteIcon from '../../icons/Favorite';
import KnockIcon from '../../icons/Knock';
import LikeIcon from '../../icons/Like';

import styles from './Notification.module.scss';
import { Text } from '../typography';

export type NotificationType =
  | 'like'
  | 'favorite'
  | 'knock'
  | 'comment'
  | 'news'
  | 'moderate'
  | 'contact'
  | 'platform';

export type NotificationModerateVariant = 'error' | 'offence';

export interface NotificationUser {
  name: string;
  avatar?: string;
}

export interface NotificationProps {
  type: NotificationType;

  users?: NotificationUser[];
  extraCount?: number;
  actionText?: string;
  title?: string;
  titleHref?: string;

  karma?: string;
  date?: string;

  body?: string;

  variant?: NotificationModerateVariant;
  ruleTitle?: string;
  ruleHref?: string;

  platformLogo?: ReactNode;

  className?: string;
}

const TYPE_ICON: Record<
  'like' | 'favorite' | 'knock' | 'comment' | 'news',
  ReactNode
> = {
  like: <LikeIcon style={{ width: 20, height: 20 }} />,
  favorite: <FavoriteColorIcon style={{ width: 20, height: 20 }} />,
  knock: <KnockIcon style={{ width: 20, height: 20 }} />,
  comment: <CommentsIcon style={{ width: 20, height: 20 }} />,
  news: <FavoriteIcon style={{ width: 20, height: 20 }} />,
};

function renderUsers(users: NotificationUser[], extraCount?: number): ReactNode {
  if (users.length === 0) return null;
  if (extraCount != null && extraCount > 0) {
    return (
      <>
        <Text variant="titleS" as="span">{users[0].name}</Text>
        {' и еще '}
        <Text variant="titleS" as="span">{extraCount}</Text>
        {' участника'}
      </>
    );
  }
  if (users.length >= 2) {
    return (
      <>
        <Text variant="titleS" as="span">{users[0].name}</Text>
        {' и '}
        <Text variant="titleS" as="span">{users[1].name}</Text>
      </>
    );
  }
  return <Text variant="titleS" as="span">{users[0].name}</Text>;
}

function Avatar({ user }: { user: NotificationUser }) {
  if (user.avatar) {
    return <img src={user.avatar} alt={user.name} className={styles.avatar} />;
  }
  return <span className={styles.avatarPlaceholder} aria-hidden />;
}

export const Notification = ({
  type,
  users = [],
  extraCount,
  actionText,
  title,
  titleHref,
  karma,
  date,
  body,
  variant = 'error',
  ruleTitle,
  ruleHref,
  platformLogo,
  className,
}: NotificationProps) => {
  if (type !== 'moderate' && type !== 'contact' && type !== 'platform') {
    return (
      <div className={clsx(styles.lineCard, className)}>
        <span className={styles.lineIcon} aria-hidden>
          {TYPE_ICON[type]}
        </span>
        <p className={styles.lineText}>
          {renderUsers(users, extraCount)}
          {actionText && <> {actionText}</>}
          {title && (
            <>
              {' • '}
              {titleHref ? (
                <a href={titleHref} className={styles.titleLink}>
                  <Text variant="titleS" as="span">{title}</Text>
                </a>
              ) : (
                <Text variant="titleS" as="span">{title}</Text>
              )}
            </>
          )}
        </p>
      </div>
    );
  }

  if (type === 'moderate') {
    const isOffence = variant === 'offence';
    const user = users[0];
    const nameClass = isOffence ? styles.black : styles.white;
    const dateClass = isOffence ? styles.black : styles.white;
    const dotClass  = isOffence ? styles.dot : styles.dotWhite;
    const bodyClass = isOffence ? styles.black : styles.white;
    return (
      <div className={clsx(styles.moderateCard, isOffence ? styles.moderateOffence : styles.moderateError, className)}>
        <div className={styles.avatarRow}>
          {user && <Avatar user={user} />}
          <div className={styles.content}>
            {user && (
              <div className={styles.headerMeta}>
                <Text variant="titleS" as="span" className={nameClass}>{user.name}</Text>
                {karma && <><span className={dotClass}>•</span><Text variant="linksAccent" as="span" className={styles.white}>{karma}</Text></>}
                {date  && <><span className={dotClass}>•</span><Text variant="textAttribute" as="span" className={dateClass}>{date}</Text></>}
              </div>
            )}
            {(body || ruleTitle) && <div className={styles.divider} aria-hidden />}
            {body && <Text variant="textAttribute" as="p" className={bodyClass}>{body}</Text>}
            {ruleTitle && (
              ruleHref ? (
                <a href={ruleHref} className={styles.ruleLink}>
                  <Text variant="linksAccent" as="span" className={styles.white}>{ruleTitle}</Text>
                </a>
              ) : (
                <Text variant="linksAccent" as="span" className={styles.white}>{ruleTitle}</Text>
              )
            )}
          </div>
        </div>
      </div>
    );
  }

  if (type === 'contact') {
    const user = users[0];
    return (
      <div className={clsx(styles.richCard, className)}>
        <div className={styles.avatarRow}>
          {user && <Avatar user={user} />}
          <div className={styles.content}>
            {user && (
              <div className={styles.headerMeta}>
                <Text variant="titleS" as="span">{user.name}</Text>
                {karma && <><span className={styles.dot}>•</span><Text variant="text" as="span">{karma}</Text></>}
                {date  && <><span className={styles.dot}>•</span><Text variant="textAttribute" as="span">{date}</Text></>}
              </div>
            )}
            <div className={styles.divider} aria-hidden />
            {body && <Text variant="textAttribute" as="p">{body}</Text>}
            <Text variant="buttonsBasicS" as="p" className={styles.warning}>
              Пожалуйста, будьте внимательны, переходя в другие мессенджеры или сервисы: оценивайте возможные риски и не раскрывайте личную информацию.
            </Text>
          </div>
        </div>
      </div>
    );
  }

  const platformUser = users[0];
  return (
    <div className={clsx(styles.richCard, className)}>
      <div className={styles.avatarRow}>
        {platformLogo && <span className={styles.platformLogo} aria-hidden>{platformLogo}</span>}
        <div className={styles.content}>
          {(platformUser || karma || date) && (
            <div className={styles.headerMeta}>
              {platformUser && <Text variant="titleS" as="span">{platformUser.name}</Text>}
              {karma && <><span className={styles.dot}>•</span><Text variant="text" as="span">{karma}</Text></>}
              {date  && <><span className={styles.dot}>•</span><Text variant="textAttribute" as="span">{date}</Text></>}
            </div>
          )}
          {body && <div className={styles.divider} aria-hidden />}
          {body && <Text variant="textAttribute" as="p">{body}</Text>}
        </div>
      </div>
    </div>
  );
};
