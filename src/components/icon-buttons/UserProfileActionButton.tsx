import { clsx } from 'clsx';
import type { ButtonHTMLAttributes, ComponentType } from 'react';
import { forwardRef } from 'react';

import { Icon, type IconComponentProps } from '../../icons';

import { BaseIconButton } from './BaseIconButton';

import styles from './UserProfileActionButton.module.scss';

export type UserProfileActionButtonIcon =
  | 'settings'
  | 'profile'
  | 'filters'
  | 'followers'
  | 'link';
const glyphByIcon: Record<UserProfileActionButtonIcon, ComponentType<IconComponentProps>> = {
  settings: Icon.Setting,
  profile: Icon.Profile,
  filters: Icon.Filtrs,
  followers: Icon.Followers,
  link: Icon.Link,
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
      glyph={<Glyph size={40} variant="line" width={30} height={30} />}
      {...rest}
    />
  );
});
