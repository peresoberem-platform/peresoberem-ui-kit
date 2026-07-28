import { clsx } from 'clsx';
import { Icon } from '../../icons';

import styles from './UserProfileExpertIcon.module.css';

export type UserProfileExpertIconVariant = 'default' | 'anotherColor';

const variantClass: Record<UserProfileExpertIconVariant, string> = {
  default: '',
  anotherColor: styles.anotherColor,
};

export interface UserProfileExpertIconProps {
  variant?: UserProfileExpertIconVariant;
  className?: string;
}

export const UserProfileExpertIcon = ({ variant = 'default', className }: UserProfileExpertIconProps) => {
  return (
    <span className={clsx(styles.root, variantClass[variant], className)} aria-hidden>
      <span className={styles.glyph}>
        <Icon.Expert size={20} />
      </span>
    </span>
  );
};
