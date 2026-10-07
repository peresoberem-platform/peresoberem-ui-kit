import { clsx } from 'clsx';
import type { ComponentType } from 'react';

import type { IconProps } from '../../icons';
import {
  IconFiltrs40PxLine,
  IconFollowers40PxLine,
  IconLink40PxLine,
  IconProfile40PxLine,
  IconSetting40PxLine,
} from '../../icons';

import styles from './UserProfileActionButton.module.scss';

export type UserProfileActionButtonIcon =
  | 'settings'
  | 'profile'
  | 'filters'
  | 'followers'
  | 'link';
export type UserProfileActionButtonVariant = 'yellow' | 'hover' | 'touched' | 'disabled';

const iconComponent: Record<UserProfileActionButtonIcon, ComponentType<IconProps>> = {
  settings: IconSetting40PxLine,
  profile: IconProfile40PxLine,
  filters: IconFiltrs40PxLine,
  followers: IconFollowers40PxLine,
  link: IconLink40PxLine,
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
  const Icon = iconComponent[icon];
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
        <Icon width={30} height={30} aria-hidden />
      </span>
    </button>
  );
};
