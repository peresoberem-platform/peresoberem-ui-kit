import { clsx } from 'clsx';
import styles from './ProfileCategoryButton.module.scss';

export type ProfileCategoryButtonVariant =
  | 'active'
  | 'inactive'
  | 'hover'
  | 'inactiveHover'
  | 'locked';

export interface ProfileCategoryButtonProps {
  label: string;
  variant?: ProfileCategoryButtonVariant;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
}

export const ProfileCategoryButton = ({
  label,
  variant = 'active',
  className,
  disabled,
  onClick,
}: ProfileCategoryButtonProps) => {
  const isNonInteractive = variant === 'locked' || disabled;
  const visualVariant = disabled ? 'locked' : variant;

  return (
    <button
      type="button"
      className={clsx(styles.button, styles[visualVariant], className)}
      onClick={onClick}
      disabled={isNonInteractive}
    >
      {label}
    </button>
  );
};
