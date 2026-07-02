import type { HTMLAttributes, ReactNode } from 'react';
import { clsx } from 'clsx';

import { Text } from '../typography/Text';

import styles from './Dropdown.module.css';

export type DropdownVariant = 'full' | 'short' | 'burger';

export type DropdownItem = {
  id: string;
  label: ReactNode;
  href?: string;
  onClick?: () => void;
};

export type DropdownProps = {
  /** `full` — компактная панель; `short` — вертикальный список; `burger` — полноэкранное мобильное меню */
  variant?: DropdownVariant;
  items: DropdownItem[];
  /** Содержимое нижней строки (логотип + кнопка закрытия для burger) */
  footer?: ReactNode;
  className?: string;
  'aria-label'?: string;
} & Omit<HTMLAttributes<HTMLElement>, 'children'>;

/**
 * Панель выпадающего списка (Figma: MenuList Emerald).
 */
export const Dropdown = ({
  variant = 'full',
  items,
  footer,
  className,
  'aria-label': ariaLabel = 'Меню',
  ...rest
}: DropdownProps) => {
  const rootClass =
    variant === 'short'
      ? styles.rootShort
      : variant === 'burger'
        ? styles.rootBurger
        : styles.rootFull;

  return (
    <nav
      className={clsx(styles.root, rootClass, className)}
      aria-label={ariaLabel}
      {...rest}
    >
      <div className={styles.items}>
        {items.map((item) => {
          const label = (
            <Text.Service.LinksMenu as="span" className={styles.label}>
              {item.label}
            </Text.Service.LinksMenu>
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
      </div>

      {footer != null && <div className={styles.burgerFooter}>{footer}</div>}
    </nav>
  );
};
