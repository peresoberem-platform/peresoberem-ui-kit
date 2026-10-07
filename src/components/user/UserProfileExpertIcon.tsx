import { clsx } from 'clsx';
import { Icon } from '../../icons';

import styles from './UserProfileExpertIcon.module.scss';

export type UserProfileExpertIconVariant = 'default' | 'anotherColor';
export type UserProfileExpertIconSize = 'm' | 's';

const variantClass: Record<UserProfileExpertIconVariant, string> = {
  default: '',
  anotherColor: styles.anotherColor,
};

export interface UserProfileExpertIconProps {
  variant?: UserProfileExpertIconVariant;
  /** `m` — 40px (по умолчанию), `s` — 30px (Figma: UserBox state=Cut, 6132:143054) */
  size?: UserProfileExpertIconSize;
  className?: string;
}

export const UserProfileExpertIcon = ({ variant = 'default', size = 'm', className }: UserProfileExpertIconProps) => {
  const isSmall = size === 's';
  const glyphSize = isSmall ? 15 : 20;

  return (
    <span className={clsx(styles.root, isSmall && styles.sizeS, variantClass[variant], className)} aria-hidden>
      <span className={styles.glyph}>
        <Icon.Expert size={20} width={glyphSize} height={glyphSize} />
      </span>
    </span>
  );
};
