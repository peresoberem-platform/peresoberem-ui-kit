import { clsx } from 'clsx';
import {
  Children,
  cloneElement,
  createContext,
  forwardRef,
  isValidElement,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ButtonHTMLAttributes,
  type ElementType,
  type HTMLAttributes,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
} from 'react';

import { Avatar } from '../avatar/Avatar';
import { BaseButton } from '../buttons/BaseButton';
import { IconButton } from '../icon-buttons/IconButton';
import { Stack } from '../layout/Stack';
import ArrowDownFullIcon from '../../icons/ArrowDownFull';
import ArrowRightFullIcon from '../../icons/ArrowRightFull';
import CloseIcon from '../../icons/Close';
import HamburgerIcon from '../../icons/Hamburger';
import LogoIcon from '../../icons/Logo';
import RollUpIcon from '../../icons/RollUp';

import styles from './AppBar.module.scss';

export type AppBarColor = 'emerald' | 'white';
export type AppBarView = 'full' | 'short' | 'mobile';
export type AppBarButtonTone = 'contrast' | 'accent';
export type AppBarBreakpoints = { md?: number; lg?: number; xl?: number };

type AppBarContextValue = {
  color: AppBarColor;
  view: AppBarView;
  menuOpen: boolean;
  accountOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  setAccountOpen: (open: boolean) => void;
};

const AppBarContext = createContext<AppBarContextValue | null>(null);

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

function textOf(children: ReactNode): string {
  if (typeof children === 'string' || typeof children === 'number') return String(children);
  if (Array.isArray(children)) return children.map(textOf).join('');
  if (isValidElement(children)) return textOf((children.props as { children?: ReactNode }).children);
  return '';
}

type LinkishProps = {
  component?: ElementType;
  href?: string;
  to?: string;
};

function linkRoot(component: ElementType | undefined, href: string | undefined) {
  if (component) return component;
  if (href) return 'a';
  return BaseButton;
}

const defaultBreakpoints = { md: 768, lg: 1080 };

const viewOrder: AppBarView[] = ['mobile', 'short', 'full'];

function useViewportWidth() {
  const [width, setWidth] = useState(() => (typeof window === 'undefined' ? 1081 : window.innerWidth));
  useEffect(() => {
    const update = () => setWidth(window.innerWidth);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  return width;
}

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

function actionVisible(child: ReactNode, view: AppBarView, isAuthenticated: boolean) {
  if (!isValidElement(child)) return false;
  if (child.type === AppBarAccount) return isAuthenticated;
  if (child.type === IconButton) return isAuthenticated && view !== 'mobile';
  if (child.type === AppBarButton) {
    const tone = (child.props as { tone?: AppBarButtonTone }).tone ?? 'contrast';
    return isAuthenticated ? tone !== 'accent' : true;
  }
  return !isAuthenticated;
}

export interface AppBarProps extends HTMLAttributes<HTMLElement> {
  color?: AppBarColor;
  breakpoints?: AppBarBreakpoints;
  hideView?: AppBarView[];
  isAuthenticated?: boolean;
}

const AppBarRoot = forwardRef<HTMLElement, AppBarProps>(function AppBar(
  {
    color = 'emerald',
    breakpoints,
    hideView,
    isAuthenticated = false,
    className,
    children,
    ...rest
  },
  ref,
) {
  const width = useViewportWidth();
  const md = breakpoints?.md ?? defaultBreakpoints.md;
  const lg = breakpoints?.lg ?? defaultBreakpoints.lg;
  const view = resolveView(width, md, lg, hideView);
  const [menuOpen, setMenuOpenState] = useState(false);
  const [accountOpen, setAccountOpenState] = useState(false);
  const bottom = view === 'mobile';
  const sheetOpen = bottom && (menuOpen || accountOpen);

  const setMenuOpen = (open: boolean) => {
    setMenuOpenState(open);
    if (open) setAccountOpenState(false);
  };
  const setAccountOpen = (open: boolean) => {
    setAccountOpenState(open);
    if (open) setMenuOpenState(false);
  };

  const value = useMemo(
    () => ({
      color,
      view,
      menuOpen,
      accountOpen,
      setMenuOpen,
      setAccountOpen,
    }),
    [color, view, menuOpen, accountOpen],
  );

  const logo = findPart(children, AppBarLogo);
  const menu = findPart(children, AppBarMenu);
  const actions = findPart(children, AppBarActions) as
    | ReactElement<{ children?: ReactNode }>
    | undefined;
  const account = actions
    ? findPart((actions.props as { children?: ReactNode }).children, AppBarAccount)
    : undefined;
  const accountItems = account
    ? collectPart((account.props as { children?: ReactNode }).children, AppBarAccountItem)
    : [];

  const inkColor: 'white' | 'emerald' = color === 'emerald' ? 'white' : 'emerald';
  const collapseColor: 'white' | 'emerald' = color === 'emerald' ? 'emerald' : 'white';

  return (
    <AppBarContext.Provider value={value}>
      <header
        ref={ref}
        className={clsx(
          styles.root,
          styles[color],
          bottom ? styles.bottom : styles.top,
          view === 'short' && styles.compact,
          view === 'full' && styles.full,
          className,
        )}
        {...rest}
      >
        {bottom && menuOpen && menu ? (
          <div className={styles.menuSheet}>{(menu.props as { children?: ReactNode }).children}</div>
        ) : null}
        {bottom && accountOpen ? <div className={styles.accountRow}>{accountItems}</div> : null}
        <div className={styles.bar}>
          {logo}
          {!bottom ? menu : null}
          <div className={styles.spacer} />
          {!sheetOpen && actions
            ? cloneElement(actions, {
                children: Children.toArray(actions.props.children).filter((child) =>
                  actionVisible(child, view, isAuthenticated),
                ),
              })
            : null}
          {bottom && !sheetOpen ? (
            <IconButton
              variant="outline"
              color={inkColor}
              aria-label="Меню"
              icon={<HamburgerIcon />}
              onClick={() => setMenuOpen(true)}
            />
          ) : null}
          {sheetOpen ? (
            <IconButton
              variant="outline"
              color={inkColor}
              aria-label="Закрыть"
              icon={<CloseIcon />}
              onClick={() => {
                setMenuOpen(false);
                setAccountOpen(false);
              }}
            />
          ) : null}
          <IconButton
            color={collapseColor}
            stroke
            rotated={bottom}
            aria-label="Свернуть"
            icon={<RollUpIcon />}
          />
        </div>
      </header>
    </AppBarContext.Provider>
  );
});

function AppBarLogo({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const { color, view } = useAppBar();
  const short = view !== 'full';

  return (
    <div
      className={clsx(styles.logo, short ? styles.logoShort : styles.logoFull, styles[`logo-${color}`], className)}
      role="img"
      aria-label="пересоберём"
      {...rest}
    >
      <LogoIcon aria-hidden className={styles.mark} />
      {short ? null : <span className={styles.wordmark}>пересоберём</span>}
    </div>
  );
}

function AppBarMenu({ className, children, ...rest }: HTMLAttributes<HTMLElement>) {
  const { view } = useAppBar();
  const [expanded, setExpanded] = useState(false);
  const items = collectPart(children, AppBarMenuItem);

  if (view === 'mobile') return null;

  if (view === 'short' && !expanded) {
    return (
      <nav className={clsx(styles.menu, styles.menuCompact, className)} {...rest}>
        {items[0]}
        {items.length > 1 ? (
          <BaseButton
            className={styles.ellipsis}
            aria-label="Ещё"
            onClick={() => setExpanded(true)}
          >
            …
          </BaseButton>
        ) : null}
      </nav>
    );
  }

  if (view === 'short' && expanded) {
    return (
      <nav className={clsx(styles.menu, className)} {...rest}>
        <div className={styles.menuExpanded}>
          <Stack direction="row" spacing={2}>
            {items}
          </Stack>
        </div>
      </nav>
    );
  }

  return (
    <nav className={clsx(styles.menu, className)} {...rest}>
      {children}
    </nav>
  );
}

export interface AppBarMenuItemProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>,
    LinkishProps {
  children?: ReactNode;
}

function AppBarMenuItem({
  component,
  href,
  className,
  children,
  onClick,
  ...rest
}: AppBarMenuItemProps) {
  const { color, view } = useAppBar();
  const [open, setOpen] = useState(false);
  const list = findPart(children, AppBarMenuList);
  const label = Children.toArray(children).filter(
    (child) => !(isValidElement(child) && child.type === AppBarMenuList),
  );
  const Root = list ? BaseButton : linkRoot(component, href);
  const caret = view === 'mobile' && !open ? <ArrowRightFullIcon /> : <ArrowDownFullIcon />;

  return (
    <span className={clsx(styles.item, view === 'mobile' && styles.itemBottom)}>
      <Root
        className={clsx(styles.itemControl, styles[`ink-${color}`], className)}
        href={href}
        aria-expanded={list ? open : undefined}
        onClick={(event: MouseEvent<HTMLButtonElement>) => {
          onClick?.(event);
          if (list) setOpen((value) => !value);
        }}
        {...rest}
      >
        <span className={styles.itemLabel}>{label}</span>
        {list ? <span className={styles.caret}>{caret}</span> : null}
      </Root>
      {list && open ? list : null}
    </span>
  );
}

function AppBarMenuList({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const { view } = useAppBar();
  return (
    <div
      className={clsx(styles.menuList, view === 'mobile' && styles.menuListBottom, className)}
      {...rest}
    >
      {children}
    </div>
  );
}

function AppBarActions({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={clsx(styles.actions, className)} {...rest}>
      {children}
    </div>
  );
}

export interface AppBarButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>,
    LinkishProps {
  tone?: AppBarButtonTone;
  compactIcon?: ReactNode;
  children?: ReactNode;
}

function AppBarButton({
  tone = 'contrast',
  compactIcon,
  component,
  href,
  className,
  children,
  ...rest
}: AppBarButtonProps) {
  const { color, view } = useAppBar();
  const compact = Boolean(compactIcon) && view !== 'full';
  const label = textOf(children);
  const circleColor: 'white' | 'emerald' = color === 'emerald' ? 'white' : 'emerald';

  if (compact) {
    return (
      <IconButton
        {...rest}
        component={component}
        href={href}
        color={circleColor}
        aria-label={label}
        icon={compactIcon}
        className={className}
      />
    );
  }

  const Root = linkRoot(component, href);
  return (
    <Root
      className={clsx(styles.button, styles[`button-${tone}`], styles[`button-${color}`], className)}
      href={href}
      {...rest}
    >
      {children}
    </Root>
  );
}

export interface AppBarAccountProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>,
    LinkishProps {
  src?: string;
  alt: string;
  children?: ReactNode;
}

function AppBarAccount({
  src,
  alt,
  component,
  href,
  className,
  children,
  onClick,
  ...rest
}: AppBarAccountProps) {
  const { view, accountOpen, setAccountOpen } = useAppBar();
  const items = collectPart(children, AppBarAccountItem);
  const Root = linkRoot(component, href);

  return (
    <span className={styles.account}>
      <Root
        className={clsx(styles.accountControl, className)}
        href={href}
        aria-label={alt}
        aria-expanded={items.length > 0 ? accountOpen : undefined}
        onClick={(event: MouseEvent<HTMLButtonElement>) => {
          onClick?.(event);
          if (items.length > 0) setAccountOpen(!accountOpen);
        }}
        {...rest}
      >
        <Avatar size="md" alt={alt} src={src} />
      </Root>
      {view !== 'mobile' && accountOpen ? (
        <span className={styles.accountPanel}>{items}</span>
      ) : null}
    </span>
  );
}

export interface AppBarAccountItemProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>,
    LinkishProps {
  children?: ReactNode;
}

function AppBarAccountItem({
  component,
  href,
  className,
  children,
  ...rest
}: AppBarAccountItemProps) {
  const Root = linkRoot(component, href);
  return (
    <Root className={clsx(styles.accountItem, className)} href={href} {...rest}>
      {children}
    </Root>
  );
}

export const AppBar = Object.assign(AppBarRoot, {
  Logo: AppBarLogo,
  Menu: AppBarMenu,
  MenuItem: AppBarMenuItem,
  MenuList: AppBarMenuList,
  Actions: AppBarActions,
  Button: AppBarButton,
  Account: AppBarAccount,
  AccountItem: AppBarAccountItem,
});
