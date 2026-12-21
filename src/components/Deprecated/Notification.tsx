import type { ReactNode } from 'react';
import { clsx } from 'clsx';

import CommentsIcon from '../../icons/Comments';
import FavoriteColorIcon from '../../icons/FavoriteColor';
import FavoriteIcon from '../../icons/Favorite';
import KnockIcon from '../../icons/Knock';
import LikeIcon from '../../icons/Like';

import styles from './Notification.module.scss';
import { CardText } from './CardText';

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
        <CardText variant="titleS" as="span">{users[0].name}</CardText>
        {' и еще '}
        <CardText variant="titleS" as="span">{extraCount}</CardText>
        {' участника'}
      </>
    );
  }
  if (users.length >= 2) {
    return (
      <>
        <CardText variant="titleS" as="span">{users[0].name}</CardText>
        {' и '}
        <CardText variant="titleS" as="span">{users[1].name}</CardText>
      </>
    );
  }
  return <CardText variant="titleS" as="span">{users[0].name}</CardText>;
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
                  <CardText variant="titleS" as="span">{title}</CardText>
                </a>
              ) : (
                <CardText variant="titleS" as="span">{title}</CardText>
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
                <CardText variant="titleS" as="span" className={nameClass}>{user.name}</CardText>
                {karma && <><span className={dotClass}>•</span><span className={clsx(styles.linksAccent, styles.white)}>{karma}</span></>}
                {date  && <><span className={dotClass}>•</span><CardText variant="textAttribute" as="span" className={dateClass}>{date}</CardText></>}
              </div>
            )}
            {(body || ruleTitle) && <div className={styles.divider} aria-hidden />}
            {body && <CardText variant="textAttribute" as="p" className={bodyClass}>{body}</CardText>}
            {ruleTitle && (
              ruleHref ? (
                <a href={ruleHref} className={styles.ruleLink}>
                  <span className={clsx(styles.linksAccent, styles.white)}>{ruleTitle}</span>
                </a>
              ) : (
                <span className={clsx(styles.linksAccent, styles.white)}>{ruleTitle}</span>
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
                <CardText variant="titleS" as="span">{user.name}</CardText>
                {karma && <><span className={styles.dot}>•</span><span className={styles.bodyText}>{karma}</span></>}
                {date  && <><span className={styles.dot}>•</span><CardText variant="textAttribute" as="span">{date}</CardText></>}
              </div>
            )}
            <div className={styles.divider} aria-hidden />
            {body && <CardText variant="textAttribute" as="p">{body}</CardText>}
            <p className={clsx(styles.buttonsBasicS, styles.warning)}>
              Пожалуйста, будьте внимательны, переходя в другие мессенджеры или сервисы: оценивайте возможные риски и не раскрывайте личную информацию.
            </p>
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
              {platformUser && <CardText variant="titleS" as="span">{platformUser.name}</CardText>}
              {karma && <><span className={styles.dot}>•</span><span className={styles.bodyText}>{karma}</span></>}
              {date  && <><span className={styles.dot}>•</span><CardText variant="textAttribute" as="span">{date}</CardText></>}
            </div>
          )}
          {body && <div className={styles.divider} aria-hidden />}
          {body && <CardText variant="textAttribute" as="p">{body}</CardText>}
        </div>
      </div>
    </div>
  );
};
