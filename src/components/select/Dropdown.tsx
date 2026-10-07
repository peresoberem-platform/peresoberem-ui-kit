import type { HTMLAttributes, ReactNode } from 'react';
import { useState } from 'react';
import { clsx } from 'clsx';

import { Icon } from '../../icons';
import { Text } from '../typography/Text';

import styles from './Dropdown.module.scss';

export type DropdownVariant = 'full' | 'short' | 'burger';

export type DropdownItem = {
  id: string;
  label: ReactNode;
  href?: string;
  onClick?: () => void;
  /** Иконка слева от подписи */
  icon?: ReactNode;
  /** Вложенные пункты — раскрываются inline в burger-варианте */
  items?: DropdownItem[];
};

export type DropdownProps = {
  /** `full` — компактная панель; `short` — вертикальный список; `burger` — полноэкранное мобильное меню */
  variant?: DropdownVariant;
  items: DropdownItem[];
  /** Содержимое нижней строки (логотип + кнопка закрытия для burger) */
  footer?: ReactNode;
  /** Подчёркивать подписи пунктов (по умолчанию да, как у ссылок меню) */
  underlineLabels?: boolean;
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
  underlineLabels = true,
  className,
  'aria-label': ariaLabel = 'Меню',
  ...rest
}: DropdownProps) => {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());

  const toggleExpanded = (id: string) =>
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const rootClass =
    variant === 'short'
      ? styles.rootShort
      : variant === 'burger'
        ? styles.rootBurger
        : styles.rootFull;

  const renderItem = (item: DropdownItem, isSubItem = false) => {
    const label = (
      <>
        {item.icon != null && (
          <span className={styles.itemIcon} aria-hidden>
            {item.icon}
          </span>
        )}
        <Text.Service.LinksMenu
          as="span"
          className={clsx(styles.label, !underlineLabels && styles.labelPlain)}
        >
          {item.label}
        </Text.Service.LinksMenu>
      </>
    );

    const hasSubItems = variant === 'burger' && item.items != null && item.items.length > 0;

    if (hasSubItems) {
      const isExpanded = expandedIds.has(item.id);
      return (
        <div key={item.id} className={styles.itemGroup}>
          <button
            type="button"
            className={clsx(styles.item, styles.itemExpandable)}
            onClick={() => toggleExpanded(item.id)}
          >
            {label}
            <span className={clsx(styles.expandIcon, isExpanded && styles.expandIconOpen)} aria-hidden>
              <Icon.ArrowDown variant="full" />
            </span>
          </button>
          {isExpanded && (
            <div className={styles.subItems}>
              {item.items!.map((sub) => renderItem(sub, true))}
            </div>
          )}
        </div>
      );
    }

    const itemClass = clsx(
      styles.item,
      isSubItem && styles.subItem,
      item.icon != null && styles.itemWithIcon,
    );

    if (item.href != null) {
      return (
        <a key={item.id} className={itemClass} href={item.href} onClick={item.onClick}>
          {label}
        </a>
      );
    }

    return (
      <button key={item.id} type="button" className={itemClass} onClick={item.onClick}>
        {label}
      </button>
    );
  };

  return (
    <nav
      className={clsx(styles.root, rootClass, className)}
      aria-label={ariaLabel}
      {...rest}
    >
      <div className={styles.items}>
        {items.map((item) => renderItem(item))}
      </div>

      {footer != null && <div className={styles.burgerFooter}>{footer}</div>}
    </nav>
  );
};
