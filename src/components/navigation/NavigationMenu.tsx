import { NavigationMenu as NavigationMenuPrimitive } from '@base-ui/react/navigation-menu';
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

import {
  menuAccount,
  menuAccountControl,
  menuAccountItem,
  menuAccountPanel,
  menuAccountRow,
  menuActions,
  menuBar,
  menuButton,
  menuCaret,
  menuEllipsis,
  menuExpanded,
  menuItem,
  menuItemControl,
  menuList,
  menuListReset,
  menuLogo,
  menuMark,
  menuRoot,
  menuRow,
  menuSheet,
  menuSpacer,
  menuWordmark,
} from './navigationMenu';

export type NavigationMenuColor = 'emerald' | 'white';
export type NavigationMenuView = 'full' | 'short' | 'mobile';
export type NavigationMenuButtonTone = 'contrast' | 'accent';
export type NavigationMenuBreakpoints = { md?: number; lg?: number; xl?: number };

type NavigationMenuContextValue = {
  color: NavigationMenuColor;
  view: NavigationMenuView;
  menuOpen: boolean;
  accountOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  setAccountOpen: (open: boolean) => void;
};

const NavigationMenuContext = createContext<NavigationMenuContextValue | null>(null);

function useNavigationMenu() {
  const value = useContext(NavigationMenuContext);
  if (!value) {
    throw new Error('NavigationMenu parts must be used inside NavigationMenu');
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
  if (href) return NavigationMenuPrimitive.Link;
  return BaseButton;
}

const defaultBreakpoints = { md: 768, lg: 1080 };

const viewOrder: NavigationMenuView[] = ['mobile', 'short', 'full'];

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

function resolveView(width: number, md: number, lg: number, hideView: readonly NavigationMenuView[] | undefined) {
  const hidden = new Set(hideView ?? []);
  if (viewOrder.every((view) => hidden.has(view))) {
    throw new Error('NavigationMenu hideView blocks every view');
  }
  const natural: NavigationMenuView = width > lg ? 'full' : width >= md ? 'short' : 'mobile';
  if (!hidden.has(natural)) return natural;
  const index = viewOrder.indexOf(natural);
  for (let next = index + 1; next < viewOrder.length; next += 1) {
    if (!hidden.has(viewOrder[next])) return viewOrder[next];
  }
  for (let next = index - 1; next >= 0; next -= 1) {
    if (!hidden.has(viewOrder[next])) return viewOrder[next];
  }
  throw new Error('NavigationMenu hideView blocks every view');
}

function actionVisible(child: ReactNode, view: NavigationMenuView, isAuthenticated: boolean) {
  if (!isValidElement(child)) return false;
  if (child.type === NavigationMenuAccount) return isAuthenticated;
  if (child.type === IconButton) return isAuthenticated && view !== 'mobile';
  if (child.type === NavigationMenuButton) {
    const tone = (child.props as { tone?: NavigationMenuButtonTone }).tone ?? 'contrast';
    return isAuthenticated ? tone !== 'accent' : true;
  }
  return !isAuthenticated;
}

export interface NavigationMenuProps extends HTMLAttributes<HTMLElement> {
  color?: NavigationMenuColor;
  breakpoints?: NavigationMenuBreakpoints;
  hideView?: NavigationMenuView[];
  isAuthenticated?: boolean;
}

const NavigationMenuRoot = forwardRef<HTMLElement, NavigationMenuProps>(function NavigationMenu(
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

  const logo = findPart(children, NavigationMenuLogo);
  const menu = findPart(children, NavigationMenuMenu);
  const actions = findPart(children, NavigationMenuActions) as
    | ReactElement<{ children?: ReactNode }>
    | undefined;
  const account = actions
    ? findPart((actions.props as { children?: ReactNode }).children, NavigationMenuAccount)
    : undefined;
  const accountItems = account
    ? collectPart((account.props as { children?: ReactNode }).children, NavigationMenuAccountItem)
    : [];

  const inkColor: 'white' | 'emerald' = color === 'emerald' ? 'white' : 'emerald';
  const collapseColor: 'white' | 'emerald' = color === 'emerald' ? 'emerald' : 'white';

  return (
    <NavigationMenuContext.Provider value={value}>
      <header
        ref={ref}
        className={menuRoot({ color, placement: bottom ? 'bottom' : 'top', className })}
        {...rest}
      >
        {bottom && menuOpen && menu ? (
          <NavigationMenuPrimitive.Root className={menuSheet()}>
            <NavigationMenuPrimitive.List className={menuListReset()}>
              {(menu.props as { children?: ReactNode }).children}
            </NavigationMenuPrimitive.List>
          </NavigationMenuPrimitive.Root>
        ) : null}
        {bottom && accountOpen ? <div className={menuAccountRow()}>{accountItems}</div> : null}
        <div className={menuBar({ view })}>
          {logo}
          {!bottom ? menu : null}
          <div className={menuSpacer()} />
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
    </NavigationMenuContext.Provider>
  );
});

function NavigationMenuLogo({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const { color, view } = useNavigationMenu();
  const short = view !== 'full';

  return (
    <div
      className={menuLogo({ short, className })}
      role="img"
      aria-label="пересоберём"
      {...rest}
    >
      <LogoIcon aria-hidden className={menuMark()} />
      {short ? null : <span className={menuWordmark({ color })}>пересоберём</span>}
    </div>
  );
}

function NavigationMenuMenu({ className, children, ...rest }: HTMLAttributes<HTMLElement>) {
  const { view, color } = useNavigationMenu();
  const [expanded, setExpanded] = useState(false);
  const items = collectPart(children, NavigationMenuMenuItem);

  if (view === 'mobile') return null;

  if (view === 'short' && !expanded) {
    return (
      <NavigationMenuPrimitive.Root className={menuRow({ compact: true, className })} {...rest}>
        <NavigationMenuPrimitive.List className={menuListReset()}>
          {items[0]}
          {items.length > 1 ? (
            <BaseButton
              className={menuEllipsis({ color })}
              aria-label="Ещё"
              onClick={() => setExpanded(true)}
            >
              …
            </BaseButton>
          ) : null}
        </NavigationMenuPrimitive.List>
      </NavigationMenuPrimitive.Root>
    );
  }

  if (view === 'short' && expanded) {
    return (
      <NavigationMenuPrimitive.Root className={menuRow({ className })} {...rest}>
        <NavigationMenuPrimitive.List className={menuListReset()}>
          <div className={menuExpanded()} data-expanded="">
            <Stack direction="row" spacing={2}>
              {items}
            </Stack>
          </div>
        </NavigationMenuPrimitive.List>
      </NavigationMenuPrimitive.Root>
    );
  }

  return (
    <NavigationMenuPrimitive.Root className={menuRow({ className })} {...rest}>
      <NavigationMenuPrimitive.List className={menuListReset()}>{children}</NavigationMenuPrimitive.List>
    </NavigationMenuPrimitive.Root>
  );
}

export interface NavigationMenuMenuItemProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>,
    LinkishProps {
  children?: ReactNode;
}

function NavigationMenuMenuItem({
  component,
  href,
  className,
  children,
  onClick,
  ...rest
}: NavigationMenuMenuItemProps) {
  const { color, view } = useNavigationMenu();
  const [open, setOpen] = useState(false);
  const list = findPart(children, NavigationMenuMenuList);
  const label = Children.toArray(children).filter(
    (child) => !(isValidElement(child) && child.type === NavigationMenuMenuList),
  );
  const Root = list ? NavigationMenuPrimitive.Trigger : linkRoot(component, href);
  const caret = view === 'mobile' && !open ? <ArrowRightFullIcon /> : <ArrowDownFullIcon />;

  return (
    <span className={menuItem()}>
      <Root
        className={menuItemControl({
          ink: color === 'emerald' ? 'white' : 'emerald',
          sheet: view === 'mobile',
          className,
        })}
        href={href}
        aria-expanded={list ? open : undefined}
        onClick={(event: MouseEvent<HTMLButtonElement>) => {
          onClick?.(event);
          if (list) setOpen((value) => !value);
        }}
        {...rest}
      >
        <span>{label}</span>
        {list ? <span className={menuCaret()}>{caret}</span> : null}
      </Root>
      {list && open ? (
        <NavigationMenuPrimitive.Content className={menuList({ color, bottom: view === 'mobile' })}>{list}</NavigationMenuPrimitive.Content>
      ) : null}
    </span>
  );
}

function NavigationMenuMenuList({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const { view, color } = useNavigationMenu();
  return (
    <div
      className={menuList({ color, bottom: view === 'mobile', className })}
      {...rest}
    >
      {children}
    </div>
  );
}

function NavigationMenuActions({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={menuActions({ className })} {...rest}>
      {children}
    </div>
  );
}

export interface NavigationMenuButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>,
    LinkishProps {
  tone?: NavigationMenuButtonTone;
  compactIcon?: ReactNode;
  children?: ReactNode;
}

function NavigationMenuButton({
  tone = 'contrast',
  compactIcon,
  component,
  href,
  className,
  children,
  ...rest
}: NavigationMenuButtonProps) {
  const { color, view } = useNavigationMenu();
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
      className={menuButton({ tone, color, className })}
      href={href}
      {...rest}
    >
      {children}
    </Root>
  );
}

export interface NavigationMenuAccountProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>,
    LinkishProps {
  src?: string;
  alt: string;
  children?: ReactNode;
}

function NavigationMenuAccount({
  src,
  alt,
  component,
  href,
  className,
  children,
  onClick,
  ...rest
}: NavigationMenuAccountProps) {
  const { view, accountOpen, setAccountOpen } = useNavigationMenu();
  const items = collectPart(children, NavigationMenuAccountItem);
  const Root = linkRoot(component, href);

  return (
    <span className={menuAccount()}>
      <Root
        className={menuAccountControl({ className })}
        href={href}
        aria-label={alt}
        aria-expanded={items.length > 0 ? accountOpen : undefined}
        onClick={(event: MouseEvent<HTMLButtonElement>) => {
          onClick?.(event);
          if (items.length > 0) setAccountOpen(!accountOpen);
        }}
        {...rest}
      >
        <Avatar size="md">
          {src ? <Avatar.Image src={src} alt={alt} /> : null}
          <Avatar.Fallback>{alt.slice(0, 1)}</Avatar.Fallback>
        </Avatar>
      </Root>
      {view !== 'mobile' && accountOpen ? (
        <span className={menuAccountPanel()}>{items}</span>
      ) : null}
    </span>
  );
}

export interface NavigationMenuAccountItemProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>,
    LinkishProps {
  children?: ReactNode;
}

function NavigationMenuAccountItem({
  component,
  href,
  className,
  children,
  ...rest
}: NavigationMenuAccountItemProps) {
  const Root = linkRoot(component, href);
  return (
    <Root className={menuAccountItem({ className })} href={href} {...rest}>
      {children}
    </Root>
  );
}

export const NavigationMenu = Object.assign(NavigationMenuRoot, {
  Logo: NavigationMenuLogo,
  Menu: NavigationMenuMenu,
  MenuItem: NavigationMenuMenuItem,
  MenuList: NavigationMenuMenuList,
  Actions: NavigationMenuActions,
  Button: NavigationMenuButton,
  Account: NavigationMenuAccount,
  AccountItem: NavigationMenuAccountItem,
});
