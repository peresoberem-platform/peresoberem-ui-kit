import type { HTMLAttributes, ReactNode } from 'react';

import { TopButton } from '../buttons/TopButton';
import { CardActionRoundButton } from '../icon-buttons/CardActionRoundButton';
import { Select, type DropdownItem } from '../select';

import { HeaderLogo } from './HeaderLogo';
import { HeaderMenuLink } from './HeaderMenuLink';

import styles from './Header.module.css';

export type HeaderVariant = 'full' | 'short';

export type HeaderMenuItem = {
  id: string;
  label: ReactNode;
  href?: string;
  onClick?: () => void;
  showDropdown?: boolean;
  dropdownItems?: DropdownItem[];
};

export type HeaderProps = {
  /** `full` — десктоп; `short` — мобильная версия */
  variant?: HeaderVariant;
  menuItems?: HeaderMenuItem[];
  logoLabel?: string;
  createProblemLabel?: string;
  loginLabel?: string;
  moreMenuLabel?: string;
  onCreateProblem?: () => void;
  onLogin?: () => void;
  onMoreMenu?: () => void;
  onScrollTop?: () => void;
  className?: string;
} & Omit<HTMLAttributes<HTMLElement>, 'children'>;

const defaultDropdownItems: DropdownItem[] = Array.from({ length: 2 }, (_, index) => ({
  id: `dropdown-${index}`,
  label: 'Заголовок',
  href: '#',
}));

const defaultMenuItems: HeaderMenuItem[] = Array.from({ length: 4 }, (_, index) => ({
  id: `item-${index}`,
  label: 'Заголовок',
  showDropdown: index === 0,
  dropdownItems: index === 0 ? defaultDropdownItems : undefined,
}));

const toDropdownItems = (items: HeaderMenuItem[]): DropdownItem[] =>
  items.map(({ id, label, href, onClick }) => ({
    id,
    label,
    href,
    onClick,
  }));

const renderMenuLink = (item: HeaderMenuItem, dropdownVariant: 'full' | 'short') => {
  if (item.showDropdown && item.dropdownItems != null && item.dropdownItems.length > 0) {
    return (
      <Select key={item.id} variant={dropdownVariant} items={item.dropdownItems}>
        <HeaderMenuLink showDropdown onClick={item.onClick}>
          {item.label}
        </HeaderMenuLink>
      </Select>
    );
  }

  return (
    <HeaderMenuLink
      key={item.id}
      href={item.href}
      onClick={item.onClick}
      showDropdown={item.showDropdown}
    >
      {item.label}
    </HeaderMenuLink>
  );
};

/**
 * Шапка платформы (Figma: Top Menu Full 5142:21387 — desktop, Short 5151:51001 — mobile).
 */
export const Header = ({
  variant = 'full',
  menuItems = defaultMenuItems,
  logoLabel = 'пересоберём',
  createProblemLabel = 'Создай проблему',
  loginLabel = 'Войти',
  moreMenuLabel = '...',
  onCreateProblem,
  onLogin,
  onMoreMenu,
  onScrollTop,
  className,
  ...rest
}: HeaderProps) => {
  const isShort = variant === 'short';
  const visibleItems = isShort ? menuItems.slice(0, 1) : menuItems;
  const overflowItems = toDropdownItems(menuItems.slice(1));

  return (
    <header
      className={[styles.root, isShort ? styles.rootShort : styles.rootFull, className].filter(Boolean).join(' ')}
      {...rest}
    >
      <HeaderLogo variant={isShort ? 'short' : 'full'} label={logoLabel} />

      <div className={styles.main}>
        <nav className={styles.nav} aria-label="Основное меню">
          {visibleItems.map((item) => renderMenuLink(item, 'full'))}
          {isShort &&
            (overflowItems.length > 0 ? (
              <Select variant="short" items={overflowItems} onOpenChange={(open) => open && onMoreMenu?.()}>
                <HeaderMenuLink aria-label="Ещё">{moreMenuLabel}</HeaderMenuLink>
              </Select>
            ) : (
              <HeaderMenuLink onClick={onMoreMenu} aria-label="Ещё">
                {moreMenuLabel}
              </HeaderMenuLink>
            ))}
        </nav>

        <div className={styles.actions}>
          {isShort ? (
            <CardActionRoundButton
              icon="createLine"
              variant="white"
              aria-label={createProblemLabel}
              onClick={onCreateProblem}
            />
          ) : (
            <TopButton variant="white" onClick={onCreateProblem}>
              {createProblemLabel}
            </TopButton>
          )}
          <TopButton variant="yellow" onClick={onLogin}>
            {loginLabel}
          </TopButton>
        </div>
      </div>

      <CardActionRoundButton
        icon="rollUpLine"
        variant="emerald"
        className={styles.scrollTop}
        aria-label="Наверх"
        onClick={onScrollTop}
      />
    </header>
  );
};
