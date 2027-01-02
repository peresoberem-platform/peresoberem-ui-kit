import { NavigationMenu as NavigationMenuPrimitive } from '@base-ui/react/navigation-menu';
import {
  Children,
  cloneElement,
  createContext,
  createElement,
  forwardRef,
  isValidElement,
  useContext,
  useEffect,
  useId,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type AnchorHTMLAttributes,
  type ElementType,
  type HTMLAttributes,
  type ForwardedRef,
  type ReactElement,
  type ReactNode,
  type RefObject,
} from 'react';

import { Avatar } from '../Data display/Avatar';
import { IconButton } from '../Inputs/IconButton';
import { Stack } from '../Layout/Stack';
import ArrowDownFullIcon from '../../icons/ArrowDownFull';
import ArrowRightFullIcon from '../../icons/ArrowRightFull';
import CloseIcon from '../../icons/Close';
import CreateIcon from '../../icons/Create';
import HamburgerIcon from '../../icons/Hamburger';
import LogOutIcon from '../../icons/LogOut';
import NotificationIcon from '../../icons/Notification';
import ProfileIcon from '../../icons/Profile';
import QueIcon from '../../icons/Que';
import RollUpIcon from '../../icons/RollUp';

import { ButtonLink } from './ButtonLink';
import { IconLink } from './IconLink';
import {
  menuAccount,
  menuAccountControl,
  menuAccountIcon,
  menuAccountItem,
  menuAccountPanel,
  menuAccountRow,
  menuActions,
  menuBar,
  menuBrand,
  menuCaret,
  menuEllipsis,
  menuExpanded,
  menuItem,
  menuItemControl,
  menuItems,
  menuList,
  menuListReset,
  menuHost,
  menuMark,
  menuPopup,
  menuRestore,
  menuRoot,
  menuRow,
  menuScroll,
  menuSheet,
  menuSlideClip,
  menuSpacer,
  menuWordmark,
} from './appBar';

export type AppBarColor = 'emerald' | 'white';
export type AppBarView = 'full' | 'short' | 'mobile';
export type AppBarBreakpoints = { md?: number; lg?: number; xl?: number };
export type AppBarLinkName = 'createProblem' | 'login' | 'notification';

export type AppBarLinkTarget = {
  href?: string;
  to?: string;
  component?: ElementType;
};

export type AppBarActionLink = AppBarLinkTarget & {
  name: AppBarLinkName;
};

export type AppBarAccount = {
  name?: string;
  src?: string;
  isAuthenticated?: boolean;
};

export type AppBarAccountMenuItem = AppBarLinkTarget & {
  name: string;
  label: string;
  icon?: ReactNode;
};

type AppBarContextValue = {
  color: AppBarColor;
  view: AppBarView;
  menuOpen: boolean;
  accountOpen: boolean;
  shortExpanded: boolean;
  menuEpoch: number;
  hostRef: RefObject<HTMLElement | null>;
  setMenuOpen: (open: boolean) => void;
  setAccountOpen: (open: boolean) => void;
  setShortExpanded: (open: boolean) => void;
  closeSheetBranch: () => void;
};

const AppBarContext = createContext<AppBarContextValue | null>(null);
const NestedLinkContext = createContext(false);

function useAppBar() {
  const value = useContext(AppBarContext);
  if (!value) {
    throw new Error('AppBar parts must be used inside AppBar');
  }
  return value;
}

function findPart(children: ReactNode, part: ElementType) {
  let found: ReactElement | undefined;
  Children.forEach(children, (child) => {
    if (isValidElement(child) && child.type === part) found = child;
  });
  return found;
}

function collectDirect(children: ReactNode, part: ElementType): ReactElement[] {
  const found: ReactElement[] = [];
  Children.forEach(children, (child) => {
    if (isValidElement(child) && child.type === part) found.push(child);
  });
  return found;
}

function collectPart(children: ReactNode, part: ElementType): ReactElement[] {
  const found: ReactElement[] = [];
  Children.forEach(children, (child) => {
    if (!isValidElement(child)) return;
    if (child.type === part) {
      found.push(child);
      return;
    }
    found.push(...collectPart((child.props as { children?: ReactNode }).children, part));
  });
  return found;
}

function findLink(links: AppBarActionLink[] | undefined, name: AppBarLinkName) {
  return links?.find((item) => item.name === name);
}

function targetProps(target: AppBarLinkTarget | undefined) {
  if (!target) return {};
  if (target.component) {
    return {
      component: target.component,
      ...(target.to != null ? { to: target.to } : {}),
    };
  }
  return target.href != null ? { href: target.href } : {};
}

function renderMenuStack(children: ReactNode, direction: 'row' | 'column', gap: number) {
  const stack = findPart(children, Stack);
  if (stack) {
    return cloneElement(stack, { direction, gap } as { direction: 'row' | 'column'; gap: number });
  }
  return <div className={menuItems({ direction })}>{children}</div>;
}

function renderFullMenu(children: ReactNode) {
  return (
    <div className={menuScroll()} data-menu-scroll="">
      {renderMenuStack(children, 'row', 4)}
    </div>
  );
}

function brandMatches(brand: ReactElement, view: AppBarView) {
  const props = brand.props as { full?: boolean; short?: boolean; mobile?: boolean };
  if (view === 'full') return props.full === true;
  if (view === 'short') return props.short === true;
  return props.mobile === true;
}

const defaultBreakpoints = { md: 768, lg: 1080 };

const viewOrder: AppBarView[] = ['mobile', 'short', 'full'];

function resolveView(width: number, md: number, lg: number, hideView: readonly AppBarView[] | undefined) {
  const hidden = new Set(hideView ?? []);
  if (viewOrder.every((view) => hidden.has(view))) {
    throw new Error('AppBar hideView blocks every view');
  }
  const natural: AppBarView = width > lg ? 'full' : width >= md ? 'short' : 'mobile';
  if (!hidden.has(natural)) return natural;
  const index = viewOrder.indexOf(natural);
  for (let next = index + 1; next < viewOrder.length; next += 1) {
    if (!hidden.has(viewOrder[next])) return viewOrder[next];
  }
  for (let next = index - 1; next >= 0; next -= 1) {
    if (!hidden.has(viewOrder[next])) return viewOrder[next];
  }
  throw new Error('AppBar hideView blocks every view');
}

function viewRanges(md: number, lg: number) {
  return [
    { query: `(max-width: ${md - 1}px)`, sample: md - 1 },
    { query: `(min-width: ${md}px) and (max-width: ${lg}px)`, sample: md },
    { query: `(min-width: ${lg + 1}px)`, sample: lg + 1 },
  ] as const;
}

function reachableViews(md: number, lg: number, hideView: readonly AppBarView[] | undefined) {
  return [...new Set(viewRanges(md, lg).map(({ sample }) => resolveView(sample, md, lg, hideView)))];
}

function resolveViewFromMedia(md: number, lg: number, hideView: readonly AppBarView[] | undefined) {
  const ranges = viewRanges(md, lg);
  const matched = ranges.find(({ query }) => window.matchMedia(query).matches) ?? ranges[2];
  return resolveView(matched.sample, md, lg, hideView);
}

function subscribeViewQueries(md: number, lg: number, onChange: () => void) {
  const lists = viewRanges(md, lg).map(({ query }) => window.matchMedia(query));
  for (const list of lists) list.addEventListener('change', onChange);
  return () => {
    for (const list of lists) list.removeEventListener('change', onChange);
  };
}

function useAppBarView(md: number, lg: number, hideView: readonly AppBarView[] | undefined) {
  const hideKey = (hideView ?? []).join(',');
  return useSyncExternalStore<AppBarView | null>(
    (onChange) => subscribeViewQueries(md, lg, onChange),
    () => resolveViewFromMedia(md, lg, hideKey ? (hideKey.split(',') as AppBarView[]) : hideView),
    () => null,
  );
}

function usesDefaultViewCss(md: number, lg: number, hideView: readonly AppBarView[] | undefined) {
  return md === defaultBreakpoints.md && lg === defaultBreakpoints.lg && (hideView == null || hideView.length === 0);
}

function hideCss(key: string, md: number, lg: number, hideView: readonly AppBarView[] | undefined) {
  return viewRanges(md, lg)
    .map(({ query, sample }) => {
      const view = resolveView(sample, md, lg, hideView);
      return `@media ${query}{[data-appbar="${key}"][data-view]:not([data-view="${view}"]){display:none!important}}`;
    })
    .join('');
}

function defaultAccountMenu(): AppBarAccountMenuItem[] {
  return [
    { name: 'profile', label: 'Профиль', href: '#profile', icon: <ProfileIcon /> },
    { name: 'faq', label: 'FAQ', href: '#faq', icon: <QueIcon /> },
    { name: 'logout', label: 'Выйти', href: '#logout', icon: <LogOutIcon /> },
  ];
}

export interface AppBarProps extends HTMLAttributes<HTMLElement> {
  color?: AppBarColor;
  breakpoints?: AppBarBreakpoints;
  hideView?: AppBarView[];
  links?: AppBarActionLink[];
  account?: AppBarAccount;
  setAccountMenu?: (items: AppBarAccountMenuItem[]) => AppBarAccountMenuItem[];
}

const AppBarRoot = forwardRef<HTMLElement, AppBarProps>(function AppBar(
  {
    color = 'emerald',
    breakpoints,
    hideView,
    links,
    account,
    setAccountMenu,
    className,
    children,
    ...rest
  },
  ref,
) {
  const md = breakpoints?.md ?? defaultBreakpoints.md;
  const lg = breakpoints?.lg ?? defaultBreakpoints.lg;
  const currentView = useAppBarView(md, lg, hideView);
  const views = currentView === null ? reachableViews(md, lg, hideView) : [currentView];
  const cssKey = useId();
  const defaultCss = usesDefaultViewCss(md, lg, hideView);
  const generatedCss = currentView === null && !defaultCss ? hideCss(cssKey, md, lg, hideView) : null;
  const [menuOpen, setMenuOpenState] = useState(false);
  const [accountOpen, setAccountOpenState] = useState(false);
  const [shortExpanded, setShortExpanded] = useState(false);
  const [menuEpoch, setMenuEpoch] = useState(0);
  const [collapsed, setCollapsed] = useState(false);
  const [restorePhase, setRestorePhase] = useState<'hidden' | 'entering' | 'shown' | 'leaving'>('hidden');
  const [sheetValue, setSheetValue] = useState<string | null>(null);
  const [menuSheetMounted, setMenuSheetMounted] = useState(false);
  const [menuSheetShown, setMenuSheetShown] = useState(false);
  const [accountRowMounted, setAccountRowMounted] = useState(false);
  const [accountRowShown, setAccountRowShown] = useState(false);
  const hostsRef = useRef(new Set<HTMLElement>());
  const accountItems = setAccountMenu ? setAccountMenu(defaultAccountMenu()) : defaultAccountMenu();
  const isAuthenticated = account?.isAuthenticated === true;
  const { id: callerId, ...headerRest } = rest;

  const setMenuOpen = (open: boolean) => {
    setMenuOpenState(open);
    if (open) {
      setMenuSheetMounted(true);
      setMenuSheetShown(false);
      setAccountOpenState(false);
      setAccountRowMounted(false);
      setAccountRowShown(false);
    } else {
      setMenuSheetShown(false);
      setSheetValue(null);
    }
  };
  const setAccountOpen = (open: boolean) => {
    setAccountOpenState(open);
    if (open) {
      setAccountRowMounted(true);
      setAccountRowShown(false);
      setMenuOpenState(false);
      setSheetValue(null);
      setMenuSheetMounted(false);
      setMenuSheetShown(false);
    } else {
      setAccountRowShown(false);
    }
  };
  const closeSheetBranch = () => setSheetValue(null);

  const closeOpenMenus = () => {
    setMenuOpenState(false);
    setAccountOpenState(false);
    setMenuSheetShown(false);
    setAccountRowShown(false);
    setSheetValue(null);
    setMenuEpoch((epoch) => epoch + 1);
    setShortExpanded(false);
  };

  useEffect(() => {
    if (restorePhase !== 'entering') return;
    const frame = requestAnimationFrame(() => setRestorePhase('shown'));
    return () => cancelAnimationFrame(frame);
  }, [restorePhase]);

  useEffect(() => {
    if (!menuOpen || !menuSheetMounted) return;
    const frame = requestAnimationFrame(() => setMenuSheetShown(true));
    return () => cancelAnimationFrame(frame);
  }, [menuOpen, menuSheetMounted]);

  useEffect(() => {
    if (!accountOpen || !accountRowMounted) return;
    const frame = requestAnimationFrame(() => setAccountRowShown(true));
    return () => cancelAnimationFrame(frame);
  }, [accountOpen, accountRowMounted]);

  useEffect(() => {
    if (menuSheetShown || !menuSheetMounted || menuOpen) return;
    const timer = window.setTimeout(() => setMenuSheetMounted(false), 350);
    return () => window.clearTimeout(timer);
  }, [menuOpen, menuSheetMounted, menuSheetShown]);

  useEffect(() => {
    if (accountRowShown || !accountRowMounted || accountOpen) return;
    const timer = window.setTimeout(() => setAccountRowMounted(false), 350);
    return () => window.clearTimeout(timer);
  }, [accountOpen, accountRowMounted, accountRowShown]);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      for (const host of hostsRef.current) {
        if (host.contains(target)) return;
      }
      closeOpenMenus();
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, []);

  return (
    <>
      {generatedCss ? <style dangerouslySetInnerHTML={{ __html: generatedCss }} /> : null}
      {views.map((view) => (
        <AppBarView
          key={view}
          view={view}
          paintSsr={currentView === null}
          defaultCss={defaultCss}
          cssKey={cssKey}
          takeRootRef={currentView === view}
          rootRef={ref}
          callerId={callerId}
          hostsRef={hostsRef}
          color={color}
          className={className}
          headerRest={headerRest}
          links={links}
          account={account}
          accountItems={accountItems}
          isAuthenticated={isAuthenticated}
          menuOpen={menuOpen}
          accountOpen={accountOpen}
          shortExpanded={shortExpanded}
          menuEpoch={menuEpoch}
          collapsed={collapsed}
          restorePhase={restorePhase}
          sheetValue={sheetValue}
          menuSheetMounted={menuSheetMounted}
          menuSheetShown={menuSheetShown}
          accountRowMounted={accountRowMounted}
          accountRowShown={accountRowShown}
          setMenuOpen={setMenuOpen}
          setAccountOpen={setAccountOpen}
          setShortExpanded={setShortExpanded}
          closeSheetBranch={closeSheetBranch}
          onCollapse={() => {
            closeOpenMenus();
            setRestorePhase('hidden');
            setCollapsed(true);
          }}
          setCollapsed={setCollapsed}
          setRestorePhase={setRestorePhase}
          setSheetValue={setSheetValue}
          setMenuSheetMounted={setMenuSheetMounted}
          setAccountRowMounted={setAccountRowMounted}
        >
          {children}
        </AppBarView>
      ))}
    </>
  );
});

type AppBarViewProps = {
  view: AppBarView;
  paintSsr: boolean;
  defaultCss: boolean;
  cssKey: string;
  takeRootRef: boolean;
  rootRef: ForwardedRef<HTMLElement>;
  callerId?: string;
  hostsRef: RefObject<Set<HTMLElement>>;
  color: AppBarColor;
  className?: string;
  headerRest: HTMLAttributes<HTMLElement>;
  links?: AppBarActionLink[];
  account?: AppBarAccount;
  accountItems: AppBarAccountMenuItem[];
  isAuthenticated: boolean;
  menuOpen: boolean;
  accountOpen: boolean;
  shortExpanded: boolean;
  menuEpoch: number;
  collapsed: boolean;
  restorePhase: 'hidden' | 'entering' | 'shown' | 'leaving';
  sheetValue: string | null;
  menuSheetMounted: boolean;
  menuSheetShown: boolean;
  accountRowMounted: boolean;
  accountRowShown: boolean;
  setMenuOpen: (open: boolean) => void;
  setAccountOpen: (open: boolean) => void;
  setShortExpanded: (open: boolean) => void;
  closeSheetBranch: () => void;
  onCollapse: () => void;
  setCollapsed: (collapsed: boolean) => void;
  setRestorePhase: (phase: 'hidden' | 'entering' | 'shown' | 'leaving') => void;
  setSheetValue: (value: string | null) => void;
  setMenuSheetMounted: (mounted: boolean) => void;
  setAccountRowMounted: (mounted: boolean) => void;
  children: ReactNode;
};

function AppBarView({
  view,
  paintSsr,
  defaultCss,
  cssKey,
  takeRootRef,
  rootRef,
  callerId,
  hostsRef,
  color,
  className,
  headerRest,
  links,
  account,
  accountItems,
  isAuthenticated,
  menuOpen,
  accountOpen,
  shortExpanded,
  menuEpoch,
  collapsed,
  restorePhase,
  sheetValue,
  menuSheetMounted,
  menuSheetShown,
  accountRowMounted,
  accountRowShown,
  setMenuOpen,
  setAccountOpen,
  setShortExpanded,
  closeSheetBranch,
  onCollapse,
  setCollapsed,
  setRestorePhase,
  setSheetValue,
  setMenuSheetMounted,
  setAccountRowMounted,
  children,
}: AppBarViewProps) {
  const hostRef = useRef<HTMLElement | null>(null);
  useImperativeHandle(takeRootRef ? rootRef : null, () => hostRef.current!, []);
  const bottom = view === 'mobile';
  const sheetOpen = bottom && (menuOpen || accountOpen || menuSheetMounted || accountRowMounted);
  const value = useMemo(
    () => ({
      color,
      view,
      menuOpen,
      accountOpen,
      shortExpanded,
      menuEpoch,
      hostRef,
      setMenuOpen,
      setAccountOpen,
      setShortExpanded,
      closeSheetBranch,
    }),
    [color, view, menuOpen, accountOpen, shortExpanded, menuEpoch, setMenuOpen, setAccountOpen, setShortExpanded, closeSheetBranch],
  );

  const brand = collectDirect(children, AppBarBrand).find((item) => brandMatches(item, view));
  const menu = findPart(children, AppBarMenu);
  const createLink = findLink(links, 'createProblem');
  const loginLink = findLink(links, 'login');
  const notificationLink = findLink(links, 'notification');
  const inkColor: 'white' | 'emerald' = color === 'emerald' ? 'white' : 'emerald';
  const createColor: 'white' | 'emerald' = color === 'emerald' ? 'white' : 'emerald';
  const createInk: 'white' | 'emerald' = color === 'emerald' ? 'emerald' : 'white';
  const compact = view !== 'full';
  const showCreate = true;
  const showLogin = !isAuthenticated;
  const showNotification = isAuthenticated && view !== 'mobile';
  const showAccount = isAuthenticated;
  const accountName = account?.name?.trim() ? account.name : 'test';

  const createControl =
    showCreate && compact ? (
      <IconLink
        {...targetProps(createLink)}
        color={createColor}
        secondaryColor={createInk}
        aria-label="Создай проблему"
        icon={<CreateIcon />}
      />
    ) : showCreate ? (
      <ButtonLink
        {...targetProps(createLink)}
        size="xl"
        color={createColor}
        secondaryColor={createInk}
      >
        Создай проблему
      </ButtonLink>
    ) : null;

  const loginControl = showLogin ? (
    <ButtonLink {...targetProps(loginLink)} size="xl" color="main" secondaryColor="emerald">
      Войти
    </ButtonLink>
  ) : null;

  const notificationControl = showNotification ? (
    <IconLink
      {...targetProps(notificationLink)}
      variant="outline"
      stroke
      color={inkColor}
      aria-label="Уведомления"
      icon={<NotificationIcon />}
    />
  ) : null;

  const accountControl = showAccount ? (
    <span className={menuAccount()}>
      <button
        type="button"
        className={menuAccountControl()}
        aria-label={accountName}
        aria-expanded={accountOpen}
        onClick={() => setAccountOpen(!accountOpen)}
      >
        <Avatar name={accountName} size="md" src={account?.src} />
      </button>
      {!bottom && accountOpen ? (
        <span className={menuAccountPanel({ color })} data-account-popup="">
          {accountItems.map((item) => (
            <AccountMenuLink key={item.name} item={item} />
          ))}
        </span>
      ) : null}
    </span>
  ) : null;

  return (
    <AppBarContext.Provider value={value}>
      <div
        className={menuHost()}
        {...(paintSsr
          ? defaultCss
            ? { 'data-appbar-ssr': '', 'data-view': view }
            : { 'data-appbar': cssKey, 'data-view': view }
          : {})}
      >
      <header
        ref={(node) => {
          if (hostRef.current) hostsRef.current.delete(hostRef.current);
          hostRef.current = node;
          if (node) hostsRef.current.add(node);
        }}
        id={takeRootRef ? callerId : undefined}
        className={menuRoot({
          color,
          placement: bottom ? 'bottom' : 'top',
          collapsed,
          className,
        })}
        aria-hidden={collapsed || undefined}
        onTransitionEnd={(event) => {
          if (event.target === event.currentTarget && collapsed) setRestorePhase('entering');
        }}
        {...headerRest}
      >
        {bottom && menuSheetMounted && menu ? (
          <div className={menuSlideClip()}>
            <NavigationMenuPrimitive.Root
              orientation="vertical"
              className={menuSheet({ color, shown: menuSheetShown })}
              data-menu-sheet=""
              value={sheetValue}
              onValueChange={(next, details) => {
                if (details.reason === 'trigger-hover') return;
                setSheetValue(next);
              }}
              onTransitionEnd={(event) => {
                if (event.target === event.currentTarget && !menuOpen) setMenuSheetMounted(false);
              }}
            >
              <NavigationMenuPrimitive.List className={menuListReset()}>
                {renderMenuStack((menu.props as { children?: ReactNode }).children, 'column', 1)}
              </NavigationMenuPrimitive.List>
            </NavigationMenuPrimitive.Root>
          </div>
        ) : null}
        {bottom && accountRowMounted ? (
          <div className={menuSlideClip()}>
            <div
              className={menuAccountRow({ color, shown: accountRowShown })}
              data-account-row=""
              onTransitionEnd={(event) => {
                if (event.target === event.currentTarget && !accountOpen) setAccountRowMounted(false);
              }}
            >
              {accountItems.map((item) => (
                <AccountMenuLink key={item.name} item={item} mobile />
              ))}
            </div>
          </div>
        ) : null}
        <div className={menuBar({ view, color })}>
          {brand}
          {!bottom ? menu : null}
          {!bottom ? <div className={menuSpacer()} /> : null}
          {!sheetOpen && !bottom ? (
            <div className={menuActions()}>
              {createControl}
              {loginControl}
              {notificationControl}
              {accountControl}
            </div>
          ) : null}
          {!sheetOpen && bottom ? createControl : null}
          {!sheetOpen && bottom ? loginControl : null}
          {!sheetOpen && bottom ? accountControl : null}
          {bottom && !sheetOpen ? (
            <IconButton
              variant="outline"
              stroke
              color={inkColor}
              aria-label="Меню"
              icon={<HamburgerIcon />}
              onClick={() => setMenuOpen(true)}
            />
          ) : null}
          {sheetOpen ? (
            <IconButton
              variant="outline"
              stroke
              color={inkColor}
              aria-label="Закрыть"
              icon={<CloseIcon />}
              onClick={() => {
                setMenuOpen(false);
                setAccountOpen(false);
              }}
            />
          ) : null}
          {!sheetOpen ? (
            <IconButton
              variant="outline"
              stroke
              color={inkColor}
              rotated={bottom}
              aria-label="Свернуть"
              icon={<RollUpIcon />}
              onClick={onCollapse}
            />
          ) : null}
        </div>
      </header>
      {restorePhase !== 'hidden' ? (
        <div
          className={menuRestore({
            placement: bottom ? 'bottom' : 'top',
            shown: restorePhase === 'shown',
          })}
          onTransitionEnd={(event) => {
            if (event.target === event.currentTarget && restorePhase === 'leaving') {
              setRestorePhase('hidden');
            }
          }}
        >
          <IconButton
            variant="filled"
            stroke
            color={color}
            secondaryColor={inkColor}
            rotated={!bottom}
            aria-label="Показать"
            icon={<RollUpIcon />}
            onClick={() => {
              setRestorePhase('leaving');
              setCollapsed(false);
            }}
          />
        </div>
      ) : null}
    </div>
    </AppBarContext.Provider>
  );
}

function AccountMenuLink({ item, mobile = false }: { item: AppBarAccountMenuItem; mobile?: boolean }) {
  const { color } = useAppBar();
  const Root = item.component ?? 'a';
  return (
    <Root
      className={menuAccountItem({ color, mobile })}
      {...(item.component ? (item.to != null ? { to: item.to } : {}) : item.href != null ? { href: item.href } : {})}
    >
      {item.icon ? <span className={menuAccountIcon({ mobile })}>{item.icon}</span> : null}
      {item.label}
    </Root>
  );
}

export interface AppBarBrandProps extends HTMLAttributes<HTMLDivElement> {
  full?: boolean;
  short?: boolean;
  mobile?: boolean;
}

function AppBarBrand({ full, short: shortView, mobile, className, children, ...rest }: AppBarBrandProps) {
  const { view } = useAppBar();
  const visible = view === 'full' ? full === true : view === 'short' ? shortView === true : mobile === true;
  if (!visible) return null;
  const short = view !== 'full';

  return (
    <div className={menuBrand({ short, pad: view === 'short', className })} role="img" aria-label="пересоберём" {...rest}>
      {short ? <span className={menuMark()}>{children}</span> : <span className={menuWordmark()}>{children}</span>}
    </div>
  );
}

function MenuPopup() {
  const { color, hostRef } = useAppBar();
  return (
    <NavigationMenuPrimitive.Portal container={hostRef}>
      <NavigationMenuPrimitive.Positioner side="bottom" align="start" sideOffset={5} className={menuPopup()}>
        <NavigationMenuPrimitive.Popup className={menuList({ color, bottom: false })} data-expanding-menu="">
          <NavigationMenuPrimitive.Viewport />
        </NavigationMenuPrimitive.Popup>
      </NavigationMenuPrimitive.Positioner>
    </NavigationMenuPrimitive.Portal>
  );
}

function AppBarMenu({ className, children }: HTMLAttributes<HTMLElement>) {
  const { view, color, shortExpanded, setShortExpanded, menuEpoch } = useAppBar();
  const items = collectPart(children, AppBarItem);

  if (view === 'mobile') return null;

  if (view === 'short' && !shortExpanded) {
    return (
      <NavigationMenuPrimitive.Root key={menuEpoch} className={menuRow({ compact: true, className })}>
        <NavigationMenuPrimitive.List className={menuListReset()}>
          {items[0]}
          {items.length > 1 ? (
            <li className={menuItem()}>
              <button
                className={menuEllipsis({ color })}
                aria-label="Ещё"
                type="button"
                onClick={() => setShortExpanded(true)}
              >
                …
              </button>
            </li>
          ) : null}
        </NavigationMenuPrimitive.List>
        <MenuPopup />
      </NavigationMenuPrimitive.Root>
    );
  }

  if (view === 'short' && shortExpanded) {
    return (
      <NavigationMenuPrimitive.Root key={menuEpoch} className={menuRow({ className })}>
        <NavigationMenuPrimitive.List className={menuListReset()}>
          <div className={menuExpanded()} data-expanded="">
            {renderMenuStack(children, 'row', 4)}
          </div>
        </NavigationMenuPrimitive.List>
        <MenuPopup />
      </NavigationMenuPrimitive.Root>
    );
  }

  return (
    <NavigationMenuPrimitive.Root key={menuEpoch} className={menuRow({ className })}>
      <NavigationMenuPrimitive.List className={menuListReset()}>{renderFullMenu(children)}</NavigationMenuPrimitive.List>
      <MenuPopup />
    </NavigationMenuPrimitive.Root>
  );
}

function AppBarItem({ className, ...rest }: HTMLAttributes<HTMLLIElement>) {
  const { view } = useAppBar();
  return <NavigationMenuPrimitive.Item className={menuItem({ sheet: view === 'mobile', className })} {...rest} />;
}

export interface AppBarLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>,
    AppBarLinkTarget {
  children?: ReactNode;
}

const AppBarLink = forwardRef<HTMLAnchorElement, AppBarLinkProps>(function AppBarLink(
  { component, href, to, className, children, ...rest },
  ref,
) {
  const { color, view } = useAppBar();
  const nested = useContext(NestedLinkContext);
  const render = component ? createElement(component, to != null ? { to } : {}) : undefined;

  return (
    <NavigationMenuPrimitive.Link
      ref={ref}
      href={component ? undefined : href}
      render={render}
      closeOnClick
      className={menuItemControl({
        ink: nested && view === 'mobile' ? 'emerald' : color === 'emerald' ? 'white' : 'emerald',
        sheet: view === 'mobile',
        nested: nested && view === 'mobile',
        className,
      })}
      {...rest}
    >
      {children}
    </NavigationMenuPrimitive.Link>
  );
});

function TriggerCaret() {
  const { view } = useAppBar();
  const mobile = view === 'mobile';
  return (
    <span className={menuCaret({ mobile })} data-caret="">
      {mobile ? <ArrowRightFullIcon /> : <ArrowDownFullIcon />}
    </span>
  );
}

function AppBarTrigger({
  className,
  children,
  onClick,
  ...rest
}: HTMLAttributes<HTMLButtonElement> & { children?: ReactNode }) {
  const { color, view, closeSheetBranch } = useAppBar();
  return (
    <NavigationMenuPrimitive.Trigger
      className={menuItemControl({
        ink: color === 'emerald' ? 'white' : 'emerald',
        sheet: view === 'mobile',
        className,
      })}
      onClick={onClick}
      onClickCapture={(event) => {
        if (view !== 'mobile' || event.currentTarget.getAttribute('aria-expanded') !== 'true') {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        event.nativeEvent.stopImmediatePropagation();
        closeSheetBranch();
      }}
      {...rest}
    >
      {children}
      <NavigationMenuPrimitive.Icon className="inline-flex items-center self-center">
        <TriggerCaret />
      </NavigationMenuPrimitive.Icon>
    </NavigationMenuPrimitive.Trigger>
  );
}

function MobileMenuContent({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const { color } = useAppBar();
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const item = ref.current?.closest('li');
    const trigger = item?.querySelector('[data-base-ui-navigation-menu-trigger]');
    if (!trigger) return;
    const sync = () => setOpen(trigger.getAttribute('aria-expanded') === 'true');
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(trigger, { attributes: true, attributeFilter: ['aria-expanded'] });
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={[
        'grid overflow-hidden transition-[grid-template-rows] duration-300 ease-in-out',
        open ? 'mt-1 grid-rows-[1fr]' : 'grid-rows-[0fr]',
      ].join(' ')}
      data-nested-panel=""
    >
      <div className="min-h-0 overflow-hidden">
        <div
          className={menuList({
            color,
            bottom: true,
            className: ['mt-0 box-border max-w-full', className].filter(Boolean).join(' '),
          })}
          {...rest}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

function AppBarContent({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const { view, color } = useAppBar();
  return (
    <NestedLinkContext.Provider value={true}>
      {view === 'mobile' ? (
        <MobileMenuContent className={className} {...rest}>
          {children}
        </MobileMenuContent>
      ) : (
        <NavigationMenuPrimitive.Content className={menuList({ color, bottom: false, className })} data-expanding-menu="" {...rest}>
          {children}
        </NavigationMenuPrimitive.Content>
      )}
    </NestedLinkContext.Provider>
  );
}

export const AppBar = Object.assign(AppBarRoot, {
  Brand: AppBarBrand,
  Menu: AppBarMenu,
  Item: AppBarItem,
  Link: AppBarLink,
  Trigger: AppBarTrigger,
  Content: AppBarContent,
});
