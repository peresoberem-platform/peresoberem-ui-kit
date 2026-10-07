import { clsx } from 'clsx';
import type { ComponentType } from 'react';

import type { IconProps } from '../../icons';
import { IconLogOut20PxLine, IconProfile20PxLine } from '../../icons';

import styles from './ProfileActionIcon.module.scss';

export type ProfileActionIconName = 'profile' | 'logOut';
export type ProfileActionIconVariant = 'base' | 'inactive';

const iconComponent: Record<ProfileActionIconName, ComponentType<IconProps>> = {
  profile: IconProfile20PxLine,
  logOut: IconLogOut20PxLine,
};

const variantClass: Record<ProfileActionIconVariant, string> = {
  base: styles.stateBase,
  inactive: styles.stateInactive,
};

export interface ProfileActionIconProps {
  icon: ProfileActionIconName;
  variant?: ProfileActionIconVariant;
  className?: string;
  onClick?: () => void;
}

export const ProfileActionIcon = ({
  icon,
  variant = 'base',
  className,
  onClick,
}: ProfileActionIconProps) => {
  const Icon = iconComponent[icon];
  const isDisabled = variant === 'inactive';

  return (
    <button
      type="button"
      className={clsx(styles.root, variantClass[variant], className)}
      disabled={isDisabled}
      aria-label={icon}
      onClick={onClick}
    >
      <span className={styles.glyph}>
        <Icon width={20} height={20} aria-hidden />
      </span>
    </button>
  );
};
