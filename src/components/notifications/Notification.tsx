import type { ReactNode } from 'react';
import { clsx } from 'clsx';

import { Icon } from '../../icons';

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

  // like | favorite | knock | comment | news
  users?: NotificationUser[];
  extraCount?: number;
  actionText?: string;
  title?: string;
  titleHref?: string;

  // moderate | contact — шапка
  karma?: string;
  date?: string;

  // moderate | contact | platform — тело
  body?: string;

  // moderate
  variant?: NotificationModerateVariant;
  ruleTitle?: string;
  ruleHref?: string;

  // platform
  platformLogo?: ReactNode;

  className?: string;
}

// —— Pattern A иконки ————————————————————————————

const TYPE_ICON: Record<
  'like' | 'favorite' | 'knock' | 'comment' | 'news',
  ReactNode
> = {
  like:     <Icon.Like     variant="line" size={20} />,
  favorite: <Icon.Favorite variant="color" size={20} />,
  knock:    <Icon.Knock variant="line" size={20} />,
  comment:  <Icon.Comments variant="line" size={20} />,
  news:     <Icon.Favorite variant="line" size={20} />,
};

// —— Рендер пользователей ————————————————————————

function renderUsers(users: NotificationUser[], extraCount?: number): ReactNode {
  if (users.length === 0) return null;
  if (extraCount != null && extraCount > 0) {
    return (
      <>
        <Text.Contents.Title.S as="span">{users[0].name}</Text.Contents.Title.S>
        {' и еще '}
        <Text.Contents.Title.S as="span">{extraCount}</Text.Contents.Title.S>
        {' участника'}
      </>
    );
  }
  if (users.length >= 2) {
    return (
      <>
        <Text.Contents.Title.S as="span">{users[0].name}</Text.Contents.Title.S>
        {' и '}
        <Text.Contents.Title.S as="span">{users[1].name}</Text.Contents.Title.S>
      </>
    );
  }
  return <Text.Contents.Title.S as="span">{users[0].name}</Text.Contents.Title.S>;
}

// —— Аватар ——————————————————————————————————————

function Avatar({ user }: { user: NotificationUser }) {
  if (user.avatar) {
    return <img src={user.avatar} alt={user.name} className={styles.avatar} />;
  }
  return <span className={styles.avatarPlaceholder} aria-hidden />;
}

// —— Компонент ———————————————————————————————————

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

  // Pattern A: like / favorite / knock / comment / news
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
                  <Text.Contents.Title.S as="span">{title}</Text.Contents.Title.S>
                </a>
              ) : (
                <Text.Contents.Title.S as="span">{title}</Text.Contents.Title.S>
              )}
            </>
          )}
        </p>
      </div>
    );
  }

  // Pattern B: moderate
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
                <Text.Contents.Title.S as="span" className={nameClass}>{user.name}</Text.Contents.Title.S>
                {karma && <><span className={dotClass}>•</span><Text.Links.Accent as="span" className={styles.white}>{karma}</Text.Links.Accent></>}
                {date  && <><span className={dotClass}>•</span><Text.Contents.Text.Attribute as="span" className={dateClass}>{date}</Text.Contents.Text.Attribute></>}
              </div>
            )}
            {(body || ruleTitle) && <div className={styles.divider} aria-hidden />}
            {body && <Text.Contents.Text.Attribute as="p" className={bodyClass}>{body}</Text.Contents.Text.Attribute>}
            {ruleTitle && (
              ruleHref ? (
                <a href={ruleHref} className={styles.ruleLink}>
                  <Text.Links.Accent as="span" className={styles.white}>{ruleTitle}</Text.Links.Accent>
                </a>
              ) : (
                <Text.Links.Accent as="span" className={styles.white}>{ruleTitle}</Text.Links.Accent>
              )
            )}
          </div>
        </div>
      </div>
    );
  }

  // Pattern B: contact
  if (type === 'contact') {
    const user = users[0];
    return (
      <div className={clsx(styles.richCard, className)}>
        <div className={styles.avatarRow}>
          {user && <Avatar user={user} />}
          <div className={styles.content}>
            {user && (
              <div className={styles.headerMeta}>
                <Text.Contents.Title.S as="span">{user.name}</Text.Contents.Title.S>
                {karma && <><span className={styles.dot}>•</span><Text.Service.Text as="span">{karma}</Text.Service.Text></>}
                {date  && <><span className={styles.dot}>•</span><Text.Contents.Text.Attribute as="span">{date}</Text.Contents.Text.Attribute></>}
              </div>
            )}
            <div className={styles.divider} aria-hidden />
            {body && <Text.Contents.Text.Attribute as="p">{body}</Text.Contents.Text.Attribute>}
            <Text.Buttons.Basic.S as="p" className={styles.warning}>
              Пожалуйста, будьте внимательны, переходя в другие мессенджеры или сервисы: оценивайте возможные риски и не раскрывайте личную информацию.
            </Text.Buttons.Basic.S>
          </div>
        </div>
      </div>
    );
  }

  // Pattern B: platform
  const platformUser = users[0];
  return (
    <div className={clsx(styles.richCard, className)}>
      <div className={styles.avatarRow}>
        {platformLogo && <span className={styles.platformLogo} aria-hidden>{platformLogo}</span>}
        <div className={styles.content}>
          {(platformUser || karma || date) && (
            <div className={styles.headerMeta}>
              {platformUser && <Text.Contents.Title.S as="span">{platformUser.name}</Text.Contents.Title.S>}
              {karma && <><span className={styles.dot}>•</span><Text.Service.Text as="span">{karma}</Text.Service.Text></>}
              {date  && <><span className={styles.dot}>•</span><Text.Contents.Text.Attribute as="span">{date}</Text.Contents.Text.Attribute></>}
            </div>
          )}
          {body && <div className={styles.divider} aria-hidden />}
          {body && <Text.Contents.Text.Attribute as="p">{body}</Text.Contents.Text.Attribute>}
        </div>
      </div>
    </div>
  );
};
