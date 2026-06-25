import { clsx } from 'clsx';
import type { ComponentType } from 'react';

import type { IconProps } from '../../icons';
import { IconLogOut20PxLine, IconProfile20PxLine } from '../../icons';

import styles from './ProfileActionIcon.module.css';

export type ProfileActionIconName = 'profile' | 'logOut';
export type ProfileActionIconState = 'base' | 'disactive';

const iconComponent: Record<ProfileActionIconName, ComponentType<IconProps>> = {
  profile: IconProfile20PxLine,
  logOut: IconLogOut20PxLine,
};

const stateClass: Record<ProfileActionIconState, string> = {
  base: styles.stateBase,
  disactive: styles.stateDisactive,
};

export interface ProfileActionIconProps {
  name: ProfileActionIconName;
  state?: ProfileActionIconState;
  className?: string;
  onClick?: () => void;
}

export const ProfileActionIcon = ({
  name,
  state = 'base',
  className,
  onClick,
}: ProfileActionIconProps) => {
  const Icon = iconComponent[name];
  const isDisabled = state === 'disactive';

  return (
    <button
      type="button"
      className={clsx(styles.root, stateClass[state], className)}
      disabled={isDisabled}
      aria-label={name}
      onClick={onClick}
    >
      <span className={styles.glyph}>
        <Icon width={20} height={20} aria-hidden />
      </span>
    </button>
  );
};
