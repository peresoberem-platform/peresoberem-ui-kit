import { clsx } from 'clsx';
import type { HTMLAttributes, ReactNode } from 'react';

import { CardActionIconButton, type CardActionIconVariant } from '../icon-buttons/CardActionIconButton';
import { UserProfileExpertIcon, type UserProfileExpertIconSize, type UserProfileExpertIconVariant } from './UserProfileExpertIcon';

import styles from './UserBox.module.scss';

export type UserBoxTone = 'default' | 'problem' | 'solution';
export type UserBoxVariant = 'default' | 'inprocess' | 'list';
export type UserBoxActionType = 'favorite' | 'edit';
export type UserBoxSize = UserProfileExpertIconSize;

export type UserBoxLink = {
  id: string;
  label: ReactNode;
  href?: string;
  onClick?: () => void;
};

export interface UserBoxProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  userName: ReactNode;
  date?: ReactNode;
  tone?: UserBoxTone;
  variant?: UserBoxVariant;
  size?: UserBoxSize;
  actionType?: UserBoxActionType;
  actionState?: CardActionIconVariant;
  onActionClick?: () => void;
  actionAriaLabel?: string;
  avatarVariant?: UserProfileExpertIconVariant;
  avatarUrl?: string;
  avatarAlt?: string;
  links?: UserBoxLink[];
}

export const UserBox = ({
  userName,
  date,
  tone = 'default',
  variant = 'default',
  size = 'm',
  actionType,
  actionState = 'base',
  onActionClick,
  actionAriaLabel,
  avatarVariant = 'default',
  avatarUrl,
  avatarAlt = '',
  links,
  className,
  ...rest
}: UserBoxProps) => {
  const hasLinks = variant === 'list' && links != null && links.length > 0;
  const showDate = variant !== 'inprocess' && variant !== 'list' && date != null;
  const showAction = actionType != null;
  const isHighlight = tone !== 'default';

  const rootClassName = clsx(styles.root, tone === 'problem' && styles.toneProblem, tone === 'solution' && styles.toneSolution, variant === 'list' && styles.variantList, size === 's' && styles.sizeS, isHighlight && styles.highlight, className);

  return (
    <div className={rootClassName} {...rest}>
      <div className={styles.main}>
        {avatarUrl != null ? (
          <img className={styles.avatar} src={avatarUrl} alt={avatarAlt} />
        ) : (
          <UserProfileExpertIcon variant={avatarVariant} size={size} />
        )}

        <div className={styles.textBox}>
          <p className={styles.userName}>{userName}</p>
          {showDate && <p className={styles.date}>{date}</p>}

          {hasLinks && (
            <div className={styles.links}>
              {links.map((link, index) => (
                <span key={link.id} className={styles.linkItem}>
                  {index > 0 && <span className={styles.bullet} aria-hidden />}
                  {link.href != null ? (
                    <a className={styles.link} href={link.href}>
                      {link.label}
                    </a>
                  ) : (
                    <button type="button" className={styles.linkButton} onClick={link.onClick}>
                      {link.label}
                    </button>
                  )}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {showAction && (
        <CardActionIconButton
          icon={actionType}
          variant={actionState}
          onClick={onActionClick}
          aria-label={actionAriaLabel ?? actionType}
        />
      )}
    </div>
  );
};
