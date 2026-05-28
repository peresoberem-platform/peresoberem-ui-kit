import React from 'react';
import styles from './ProfileCategoryButton.module.css';

/** Соответствует макету Button / Profile category (не путать с Basic / Princeps). */
export type ProfileCategoryButtonState =
  | 'active'
  | 'inactive'
  | 'hover'
  | 'inactiveHover'
  | 'locked';

export interface ProfileCategoryButtonProps {
  label: string;
  state?: ProfileCategoryButtonState;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
}

export const ProfileCategoryButton: React.FC<ProfileCategoryButtonProps> = ({
  label,
  state = 'active',
  className,
  disabled,
  onClick,
}) => {
  const isNonInteractive = state === 'locked' || disabled;
  const visualState = disabled ? 'locked' : state;

  return (
    <button
      type="button"
      className={[
        styles.button,
        styles[visualState],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      onClick={onClick}
      disabled={isNonInteractive}
    >
      {label}
    </button>
  );
};
