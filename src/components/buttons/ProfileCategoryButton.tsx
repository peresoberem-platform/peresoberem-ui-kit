import { clsx } from 'clsx';
import type { ButtonHTMLAttributes } from 'react';
import { forwardRef } from 'react';

import { BaseButton } from './BaseButton';

import styles from './ProfileCategoryButton.module.scss';

export type ProfileCategoryButtonVariant =
  | 'active'
  | 'inactive'
  | 'hover'
  | 'inactiveHover'
  | 'locked';

export interface ProfileCategoryButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  label: string;
  variant?: ProfileCategoryButtonVariant;
}

export const ProfileCategoryButton = forwardRef<HTMLButtonElement, ProfileCategoryButtonProps>(
  function ProfileCategoryButton({ label, variant = 'active', className, disabled, ...rest }, ref) {
    const isNonInteractive = variant === 'locked' || disabled;
    const visualVariant = disabled ? 'locked' : variant;

    return (
      <BaseButton
        ref={ref}
        className={clsx(styles.button, styles[visualVariant], className)}
        disabled={isNonInteractive}
        {...rest}
      >
        {label}
      </BaseButton>
    );
  },
);
