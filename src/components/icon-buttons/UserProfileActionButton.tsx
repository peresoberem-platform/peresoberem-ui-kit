import { clsx } from 'clsx';
import type { ComponentType } from 'react';

import { Icon, type IconComponentProps } from '../../icons';

import styles from './UserProfileActionButton.module.scss';

export type UserProfileActionButtonIcon =
  | 'settings'
  | 'profile'
  | 'filters'
  | 'followers'
  | 'link';
export type UserProfileActionButtonVariant = 'yellow' | 'hover' | 'touched' | 'disabled';

const glyphByIcon: Record<UserProfileActionButtonIcon, ComponentType<IconComponentProps>> = {
  settings: Icon.Setting,
  profile: Icon.Profile,
  filters: Icon.Filtrs,
  followers: Icon.Followers,
  link: Icon.Link,
};

const variantClass: Record<UserProfileActionButtonVariant, string> = {
  yellow: styles.yellow,
  hover: styles.yellowInset,
  touched: styles.white,
  disabled: styles.gray,
};

export interface UserProfileActionButtonProps {
  icon: UserProfileActionButtonIcon;
  variant?: UserProfileActionButtonVariant;
  className?: string;
  disabled?: boolean;
  title?: string;
  'aria-label'?: string;
  onClick?: () => void;
}

export const UserProfileActionButton = ({
  icon,
  variant = 'yellow',
  className,
  disabled,
  title,
  'aria-label': ariaLabel,
  onClick,
}: UserProfileActionButtonProps) => {
  const Glyph = glyphByIcon[icon];
  const isDisabled = disabled ?? variant === 'disabled';

  return (
    <button
      type="button"
      className={clsx(styles.root, variantClass[variant], className)}
      disabled={isDisabled}
      title={title}
      aria-label={ariaLabel ?? icon}
      onClick={onClick}
    >
      <span className={styles.glyph}>
        <Glyph size={40} variant="line" width={30} height={30} aria-hidden />
      </span>
    </button>
  );
};
