import { clsx } from 'clsx';
import { Icon } from '../../icons';

import styles from './IconCircleButton.module.scss';

/**
 * Поиск (лупа), те же стили круга 40px, что и у колокольчика.
 * Figma j4t44GAv6poVXMHwkF4VNt: 168800, 168804, 168808, 168812, 168816.
 */
export type SearchIconButtonVariant =
  | 'emerald40Filled'
  | 'emerald40FilledInset'
  | 'white40Outline'
  | 'white40OutlineInset'
  | 'grey40Filled';

const variantClass: Record<SearchIconButtonVariant, string> = {
  emerald40Filled: styles.emerald40Filled,
  emerald40FilledInset: styles.emerald40FilledInset,
  white40Outline: styles.white40Outline,
  white40OutlineInset: styles.white40OutlineInset,
  grey40Filled: styles.grey40Filled,
};

export interface SearchIconButtonProps {
  variant?: SearchIconButtonVariant;
  className?: string;
  disabled?: boolean;
  title?: string;
  'aria-label'?: string;
  onClick?: () => void;
}

export const SearchIconButton = ({
  variant = 'emerald40Filled',
  className,
  disabled,
  title,
  'aria-label': ariaLabel = 'Поиск',
  onClick,
}: SearchIconButtonProps) => {
  const useOutlineSizing = variant === 'white40Outline' || variant === 'white40OutlineInset';
  const iconSize = useOutlineSizing ? 34 : 36;

  return (
    <button
      type="button"
      className={clsx(styles.button, variantClass[variant], className)}
      disabled={disabled}
      title={title}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      <span className={styles.icon}>
        <Icon.Search size={40} variant="line" width={iconSize} height={iconSize} aria-hidden />
      </span>
    </button>
  );
};
