import { clsx } from 'clsx';
import type { ButtonHTMLAttributes } from 'react';
import { forwardRef } from 'react';

import { Icon } from '../../icons';

import { BaseIconButton } from './BaseIconButton';

import styles from './ProfileActionIcon.module.scss';

export type ProfileActionIconName = 'profile' | 'logOut';
export type ProfileActionIconVariant = 'base' | 'inactive';

const variantClass: Record<ProfileActionIconVariant, string> = {
  base: styles.stateBase,
  inactive: styles.stateInactive,
};

export interface ProfileActionIconProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  icon: ProfileActionIconName;
  variant?: ProfileActionIconVariant;
}

export const ProfileActionIcon = forwardRef<HTMLButtonElement, ProfileActionIconProps>(
  function ProfileActionIcon(
    { icon, variant = 'base', className, disabled, 'aria-label': ariaLabel, ...rest },
    ref,
  ) {
    const Glyph = icon === 'profile' ? Icon.Profile : Icon.LogOut;

    return (
      <BaseIconButton
        ref={ref}
        className={clsx(styles.root, variantClass[variant], className)}
        disabled={disabled ?? variant === 'inactive'}
        aria-label={ariaLabel ?? icon}
        glyphClassName={styles.glyph}
        glyph={<Glyph size={20} variant="line" />}
        {...rest}
      />
    );
  },
);
