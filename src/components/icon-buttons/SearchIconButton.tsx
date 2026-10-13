import { clsx } from 'clsx';
import type { ButtonHTMLAttributes } from 'react';
import { forwardRef } from 'react';

import { Icon } from '../../icons';

import { BaseIconButton } from './BaseIconButton';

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

export interface SearchIconButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  variant?: SearchIconButtonVariant;
}

export const SearchIconButton = forwardRef<HTMLButtonElement, SearchIconButtonProps>(
  function SearchIconButton(
    { variant = 'emerald40Filled', className, 'aria-label': ariaLabel = 'Поиск', ...rest },
    ref,
  ) {
    const useOutlineSizing = variant === 'white40Outline' || variant === 'white40OutlineInset';
    const iconSize = useOutlineSizing ? 34 : 36;

    return (
      <BaseIconButton
        ref={ref}
        className={clsx(styles.button, variantClass[variant], className)}
        aria-label={ariaLabel}
        glyphClassName={styles.icon}
        glyph={<Icon.Search size={40} variant="line" width={iconSize} height={iconSize} />}
        {...rest}
      />
    );
  },
);
