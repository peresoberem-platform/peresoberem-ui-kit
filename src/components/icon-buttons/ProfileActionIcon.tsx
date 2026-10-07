import { clsx } from 'clsx';
import { Icon } from '../../icons';

import styles from './ProfileActionIcon.module.scss';

export type ProfileActionIconName = 'profile' | 'logOut';
export type ProfileActionIconVariant = 'base' | 'inactive';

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
  const Glyph = icon === 'profile' ? Icon.Profile : Icon.LogOut;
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
        <Glyph size={20} variant="line" aria-hidden />
      </span>
    </button>
  );
};
