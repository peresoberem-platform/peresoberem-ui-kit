import type { HTMLAttributes, ReactNode } from 'react';
import { clsx } from 'clsx';

import { ScrollTopButton } from '../buttons/ScrollTopButton';
import { CardActionRoundButton } from '../icon-buttons/CardActionRoundButton';
import { CloseCircleButton } from '../icon-buttons/CloseCircleButton';
import { NotificationIconButton } from '../icon-buttons/NotificationIconButton';
import { Select, type MenuItem } from '../select';
import { ExpertBadge } from '../user/ExpertBadge';
import LogOutIcon from '../../icons/LogOut';
import ProfileIcon from '../../icons/Profile';
import QueIcon from '../../icons/Que';

import { HeaderLogo } from './HeaderLogo';
import { HeaderMenuLink } from './HeaderMenuLink';

import styles from './Header.module.scss';

export type HeaderVariant = 'full' | 'short';

export type HeaderMenuItem = {
  id: string;
  label: ReactNode;
  href?: string;
  onClick?: () => void;
  showDropdown?: boolean;
  dropdownItems?: MenuItem[];
};

export type HeaderProps = {
  variant?: HeaderVariant;
  menuItems?: HeaderMenuItem[];
  logoLabel?: string;
  createProblemLabel?: string;
  loginLabel?: string;
  menuButtonLabel?: string;
  isLoggedIn?: boolean;
  avatarUrl?: string;
  userName?: string;
  notificationsLabel?: string;
  profileLabel?: string;
  faqLabel?: string;
  logoutLabel?: string;
  userMenuItems?: MenuItem[];
  onNotificationsClick?: () => void;
  onAvatarClick?: () => void;
  onProfileClick?: () => void;
  onFaqClick?: () => void;
  onLogout?: () => void;
  userElement?: ReactNode;
  onCreateProblem?: () => void;
  onLogin?: () => void;
  onMoreMenu?: () => void;
  onScrollTop?: () => void;
  className?: string;
} & Omit<HTMLAttributes<HTMLElement>, 'children'>;

const defaultSubmenuItems: MenuItem[] = Array.from({ length: 2 }, (_, index) => ({
  id: `dropdown-${index}`,
  label: 'Заголовок',
  href: '#',
}));

const defaultMenuItems: HeaderMenuItem[] = Array.from({ length: 4 }, (_, index) => ({
  id: `item-${index}`,
  label: 'Заголовок',
  showDropdown: index === 0,
  dropdownItems: index === 0 ? defaultSubmenuItems : undefined,
}));

const toMenuItems = (items: HeaderMenuItem[]): MenuItem[] =>
  items.map(({ id, label, href, onClick, dropdownItems }) => ({
    id,
    label,
    href,
    onClick,
    items: dropdownItems ? toMenuItems(dropdownItems) : undefined,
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

export const Header = ({
  variant = 'full',
  menuItems = defaultMenuItems,
  logoLabel = 'пересоберём',
  createProblemLabel = 'Создай проблему',
  loginLabel = 'Войти',
  menuButtonLabel = 'Меню',
  isLoggedIn = false,
  avatarUrl,
  userName,
  notificationsLabel = 'Уведомления',
  profileLabel = 'Профиль',
  faqLabel = 'FAQ',
  logoutLabel = 'Выйти',
  userMenuItems,
  onNotificationsClick,
  onAvatarClick,
  onProfileClick,
  onFaqClick,
  onLogout,
  userElement,
  onCreateProblem,
  onLogin,
  onMoreMenu,
  onScrollTop,
  className,
  ...rest
}: HeaderProps) => {
  const isShort = variant === 'short';
  const overflowItems = toMenuItems(menuItems);

  const avatarButton = (
    <button
      type="button"
      className={styles.avatar}
      aria-label={userName ? `${profileLabel}: ${userName}` : profileLabel}
      onClick={onAvatarClick}
    >
      {avatarUrl != null ? (
        <img className={styles.avatarImage} src={avatarUrl} alt="" />
      ) : (
        <ExpertBadge />
      )}
    </button>
  );

  const resolvedUserMenu =
    userMenuItems ??
    ([
      { id: 'profile', label: profileLabel, icon: <ProfileIcon style={{ width: 20, height: 20 }} />, onClick: onProfileClick },
      { id: 'faq', label: faqLabel, icon: <QueIcon style={{ width: 20, height: 20 }} />, onClick: onFaqClick },
      { id: 'logout', label: logoutLabel, icon: <LogOutIcon style={{ width: 20, height: 20 }} />, onClick: onLogout },
    ] satisfies MenuItem[]);

  const userArea = isLoggedIn ? (
    <>
      <NotificationIconButton
        variant="emerald40Filled"
        className={styles.notifications}
        aria-label={notificationsLabel}
        onClick={onNotificationsClick}
      />
      {resolvedUserMenu.length > 0 ? (
        <Select
          variant="short"
          items={resolvedUserMenu}
          panelClassName={styles.userMenu}
          underlineLabels={false}
        >
          {avatarButton}
        </Select>
      ) : (
        avatarButton
      )}
    </>
  ) : (
    <ScrollTopButton variant="yellow" onClick={onLogin}>
      {loginLabel}
    </ScrollTopButton>
  );

  return (
    <header
      className={clsx(styles.root, isShort ? styles.rootShort : styles.rootFull, className)}
      {...rest}
    >
      <HeaderLogo variant={isShort ? 'short' : 'full'} label={logoLabel} />

      {isShort ? (
        <>
          <CardActionRoundButton
            icon="createLine"
            variant="white"
            aria-label={createProblemLabel}
            onClick={onCreateProblem}
          />
          {userElement ?? userArea}
          {overflowItems.length > 0 ? (
            <Select
              variant="burger"
              items={overflowItems}
              onOpenChange={(open) => open && onMoreMenu?.()}
              renderFooter={(close) => (
                <>
                  <HeaderLogo variant="short" aria-label="" aria-hidden />
                  <CloseCircleButton variant="white" onClick={close} />
                </>
              )}
            >
              <CardActionRoundButton
                icon="menuLine"
                variant="emerald"
                aria-label={menuButtonLabel}
              />
            </Select>
          ) : (
            <CardActionRoundButton
              icon="menuLine"
              variant="emerald"
              aria-label={menuButtonLabel}
              onClick={onMoreMenu}
            />
          )}
        </>
      ) : (
        <div className={styles.main}>
          <nav className={styles.nav} aria-label="Основное меню">
            {menuItems.map((item) => renderMenuLink(item, 'full'))}
          </nav>
          <div className={styles.actions}>
            <ScrollTopButton variant="white" onClick={onCreateProblem}>
              {createProblemLabel}
            </ScrollTopButton>
            {userArea}
          </div>
        </div>
      )}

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
