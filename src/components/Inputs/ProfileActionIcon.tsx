import { clsx } from 'clsx';
import type { ButtonHTMLAttributes } from 'react';
import { forwardRef } from 'react';

import LogOutIcon from '../../icons/LogOut';
import ProfileIcon from '../../icons/Profile';

import { BaseIconButton } from './BaseIconButton';

import styles from './ProfileActionIcon.module.scss';

export type ProfileActionIconName = 'profile' | 'logOut';

export interface ProfileActionIconProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  icon: ProfileActionIconName;
}

export const ProfileActionIcon = forwardRef<HTMLButtonElement, ProfileActionIconProps>(
  function ProfileActionIcon(
    { icon, className, 'aria-label': ariaLabel, ...rest },
    ref,
  ) {
    const Glyph = icon === 'profile' ? ProfileIcon : LogOutIcon;

    return (
      <BaseIconButton
        ref={ref}
        className={clsx(styles.root, styles.stateBase, className)}
        aria-label={ariaLabel ?? icon}
        glyphClassName={styles.glyph}
        glyph={<Glyph />}
        {...rest}
      />
    );
  },
);
