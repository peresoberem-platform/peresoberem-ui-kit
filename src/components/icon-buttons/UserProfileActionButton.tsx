import { clsx } from 'clsx';
import type { ButtonHTMLAttributes, ComponentType } from 'react';
import { forwardRef } from 'react';

import type { GlyphProps } from '../../icons';
import FiltrsIcon from '../../icons/Filtrs';
import FollowersIcon from '../../icons/Followers';
import LinkIcon from '../../icons/Link';
import ProfileIcon from '../../icons/Profile';
import SettingIcon from '../../icons/Setting';

import { BaseIconButton } from './BaseIconButton';

import styles from './UserProfileActionButton.module.scss';

export type UserProfileActionButtonIcon =
  | 'settings'
  | 'profile'
  | 'filters'
  | 'followers'
  | 'link';
const glyphByIcon: Record<UserProfileActionButtonIcon, ComponentType<GlyphProps>> = {
  settings: SettingIcon,
  profile: ProfileIcon,
  filters: FiltrsIcon,
  followers: FollowersIcon,
  link: LinkIcon,
};

export interface UserProfileActionButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  icon: UserProfileActionButtonIcon;
}

export const UserProfileActionButton = forwardRef<
  HTMLButtonElement,
  UserProfileActionButtonProps
>(function UserProfileActionButton(
  { icon, className, 'aria-label': ariaLabel, ...rest },
  ref,
) {
  const Glyph = glyphByIcon[icon];

  return (
    <BaseIconButton
      ref={ref}
      className={clsx(styles.root, styles.yellow, className)}
      aria-label={ariaLabel ?? icon}
      glyphClassName={styles.glyph}
      glyph={<Glyph />}
      {...rest}
    />
  );
});
