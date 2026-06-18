import type { HTMLAttributes, ReactNode } from 'react';

import { Text } from '../typography/Text';

import styles from './Dropdown.module.css';

export type DropdownVariant = 'full' | 'short';

export type DropdownItem = {
  id: string;
  label: ReactNode;
  href?: string;
  onClick?: () => void;
};

export type DropdownProps = {
  /** `full` — компактная панель (Figma 5146:21952); `short` — вертикальный список (Figma 5151:50974) */
  variant?: DropdownVariant;
  items: DropdownItem[];
  className?: string;
  'aria-label'?: string;
} & Omit<HTMLAttributes<HTMLElement>, 'children'>;

/**
 * Панель выпадающего списка (Figma: MenuList Emerald).
 */
export const Dropdown = ({
  variant = 'full',
  items,
  className,
  'aria-label': ariaLabel = 'Меню',
  ...rest
}: DropdownProps) => {
  return (
    <nav
      className={[
        styles.root,
        variant === 'short' ? styles.rootShort : styles.rootFull,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      aria-label={ariaLabel}
      {...rest}
    >
      {items.map((item) => {
        const label = (
          <Text variant="linksMenu" as="span" className={styles.label}>
            {item.label}
          </Text>
        );

        if (item.href != null) {
          return (
            <a key={item.id} className={styles.item} href={item.href} onClick={item.onClick}>
              {label}
            </a>
          );
        }

        return (
          <button key={item.id} type="button" className={styles.item} onClick={item.onClick}>
            {label}
          </button>
        );
      })}
    </nav>
  );
};
