import {
  forwardRef,
  useState,
  type ComponentPropsWithoutRef,
  type ElementType,
  type MouseEvent,
  type ReactNode,
} from 'react';

import ArrowLeftFullIcon from '../../icons/ArrowLeftFull';
import ArrowRightFullIcon from '../../icons/ArrowRightFull';
import { buttonPress, buttonReset } from '../../styles/button';
import { IconSurfaceContent } from '../../styles/iconCount';
import { iconPaintStyle, iconSurfaceClassName } from '../../styles/iconSurface';
import { tv } from '../../styles/tv';

import { IconButton } from '../Inputs/IconButton';

import { blockDisabledActivation, linkHover } from './surfaceLink';

const root = tv({
  base: 'font-sans text-general-black',
});

const list = tv({
  base: 'm-0 flex h-4 list-none items-center gap-1 p-0',
});

const cell = tv({
  base: 'inline-flex items-center',
});

const pageChip = tv({
  extend: buttonReset,
  base: [
    'h-4 min-w-4 rounded-small px-1 font-sans text-15 font-medium text-general-black',
    'no-underline hover:no-underline aria-disabled:no-underline',
    'aria-disabled:cursor-not-allowed',
  ],
  variants: {
    current: {
      true: 'bg-general-yellow hover:bg-general-yellow',
      false: 'bg-transparent hover:bg-general-grey-light aria-disabled:hover:bg-transparent',
    },
  },
  defaultVariants: { current: false },
});

const stepLink = tv({
  extend: buttonReset,
  base: [buttonPress(), linkHover, 'border-none no-underline text-inherit'],
});

const stepSurface = {
  size: 'xs',
  variant: 'outline',
  color: 'black',
  stroke: true,
} as const;

const gap = tv({
  base: 'inline-flex h-4 min-w-4 items-center justify-center font-sans text-15 font-medium text-general-black',
});

const ink = tv({
  base: 'translate-y-[1.5px]',
});

export type PaginationItemType = 'page' | 'previous' | 'next' | 'start-ellipsis' | 'end-ellipsis';

export type PaginationRenderItemParams = {
  page: number | null;
  type: PaginationItemType;
  selected: boolean;
  disabled: boolean;
  onClick: (event: MouseEvent<HTMLElement>) => void;
};

export type PaginationProps = {
  count: number;
  page?: number;
  defaultPage?: number;
  onChange?: (event: MouseEvent<HTMLElement>, page: number) => void;
  siblingCount?: number;
  boundaryCount?: number;
  renderItem?: (item: PaginationRenderItemParams) => ReactNode;
  'aria-label'?: string;
  className?: string;
};

type PaginationItemOwn = {
  page: number | null;
  type: PaginationItemType;
  selected?: boolean;
  disabled?: boolean;
};

export type PaginationItemProps<T extends ElementType = 'button'> = PaginationItemOwn & {
  component?: T;
} & Omit<ComponentPropsWithoutRef<T>, keyof PaginationItemOwn | 'component' | 'children'>;

function range(start: number, end: number) {
  const length = end - start + 1;
  return Array.from({ length: Math.max(length, 0) }, (_, index) => start + index);
}

function pageWindow(count: number, page: number, siblingCount: number, boundaryCount: number) {
  const startPages = range(1, Math.min(boundaryCount, count));
  const endPages = range(Math.max(count - boundaryCount + 1, boundaryCount + 1), count);

  const siblingsStart = Math.max(
    Math.min(page - siblingCount, count - boundaryCount - siblingCount * 2 - 1),
    boundaryCount + 2,
  );

  const siblingsEnd = Math.min(
    Math.max(page + siblingCount, boundaryCount + siblingCount * 2 + 2),
    endPages.length > 0 ? endPages[0]! - 2 : count - 1,
  );

  return [
    ...startPages,
    ...(siblingsStart > boundaryCount + 2
      ? (['start-ellipsis'] as const)
      : boundaryCount + 1 < count - boundaryCount
        ? [boundaryCount + 1]
        : []),
    ...range(siblingsStart, siblingsEnd),
    ...(siblingsEnd < count - boundaryCount - 1
      ? (['end-ellipsis'] as const)
      : count - boundaryCount > boundaryCount
        ? [count - boundaryCount]
        : []),
    ...endPages,
  ];
}

function defaultRenderItem(item: PaginationRenderItemParams) {
  return <PaginationItem {...item} />;
}

function PaginationItem<T extends ElementType = 'button'>({
  component,
  type,
  page,
  selected = false,
  disabled = false,
  className,
  onClick,
  onKeyDown,
  'aria-label': ariaLabel,
  ...rest
}: PaginationItemProps<T>) {
  if (type === 'start-ellipsis' || type === 'end-ellipsis') {
    return (
      <span className={gap({ className })} aria-hidden>
        <span className={ink()}>...</span>
      </span>
    );
  }

  const Root = component ?? 'button';
  const block = blockDisabledActivation(disabled);
  const isStep = type === 'previous' || type === 'next';
  const nativeButton = component == null;
  const stepIcon = type === 'previous' ? <ArrowLeftFullIcon /> : <ArrowRightFullIcon />;
  const stepLabel =
    type === 'previous'
      ? (ariaLabel ?? 'Предыдущая страница')
      : type === 'next'
        ? (ariaLabel ?? 'Следующая страница')
        : ariaLabel;

  if (isStep && nativeButton) {
    return (
      <IconButton
        {...rest}
        size={stepSurface.size}
        variant={stepSurface.variant}
        color={stepSurface.color}
        stroke={stepSurface.stroke}
        icon={stepIcon}
        aria-label={stepLabel}
        className={className}
        {...(disabled ? { 'aria-disabled': true } : {})}
        onClick={(event: MouseEvent<HTMLButtonElement>) => {
          onClick?.(event);
          block.onClick(event);
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          block.onKeyDown(event);
        }}
      />
    );
  }

  if (isStep) {
    return (
      <Root
        {...rest}
        {...(disabled ? { 'aria-disabled': true } : {})}
        {...(stepLabel != null ? { 'aria-label': stepLabel } : {})}
        style={iconPaintStyle(stepSurface.color)}
        className={stepLink({
          className: iconSurfaceClassName({
            ...stepSurface,
            disabledClass: true,
            disabledVariant: 'outline',
            className,
          }),
        })}
        onClick={(event: MouseEvent<HTMLElement>) => {
          onClick?.(event);
          block.onClick(event);
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          block.onKeyDown(event);
        }}
      >
        <IconSurfaceContent
          icon={stepIcon}
          size={stepSurface.size}
          variant={stepSurface.variant}
          disabled={disabled}
          disabledVariant="outline"
          glyphClassName="inline-flex"
        />
      </Root>
    );
  }

  return (
    <Root
      {...rest}
      {...(nativeButton ? { type: 'button' } : {})}
      {...(selected ? { 'aria-current': 'page' } : {})}
      {...(disabled ? { 'aria-disabled': true } : {})}
      {...(ariaLabel != null ? { 'aria-label': ariaLabel } : {})}
      className={pageChip({ current: selected, className })}
      onClick={(event: MouseEvent<HTMLElement>) => {
        onClick?.(event);
        block.onClick(event);
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        block.onKeyDown(event);
      }}
    >
      <span className={ink()}>{page}</span>
    </Root>
  );
}

const PaginationRoot = forwardRef<HTMLElement, PaginationProps>(function Pagination(
  {
    count,
    page,
    defaultPage = 1,
    onChange,
    siblingCount = 1,
    boundaryCount = 1,
    renderItem = defaultRenderItem,
    'aria-label': ariaLabel = 'Страницы',
    className,
  },
  ref,
) {
  const [uncontrolledPage, setUncontrolledPage] = useState(defaultPage);
  const currentPage = page ?? uncontrolledPage;
  const pages = pageWindow(count, currentPage, siblingCount, boundaryCount);

  function activate(event: MouseEvent<HTMLElement>, nextPage: number | null, disabled: boolean) {
    if (disabled || nextPage == null) return;
    onChange?.(event, nextPage);
    if (page === undefined) setUncontrolledPage(nextPage);
  }

  const items: PaginationRenderItemParams[] = [
    {
      page: currentPage - 1,
      type: 'previous',
      selected: false,
      disabled: currentPage <= 1,
      onClick: (event) => activate(event, currentPage - 1, currentPage <= 1),
    },
    ...pages.map((entry) => {
      if (entry === 'start-ellipsis' || entry === 'end-ellipsis') {
        return {
          page: null,
          type: entry,
          selected: false,
          disabled: true,
          onClick: () => undefined,
        };
      }

      return {
        page: entry,
        type: 'page' as const,
        selected: entry === currentPage,
        disabled: false,
        onClick: (event: MouseEvent<HTMLElement>) => activate(event, entry, false),
      };
    }),
    {
      page: currentPage + 1,
      type: 'next',
      selected: false,
      disabled: currentPage >= count,
      onClick: (event) => activate(event, currentPage + 1, currentPage >= count),
    },
  ];

  return (
    <nav ref={ref} aria-label={ariaLabel} className={root({ className })}>
      <ul className={list()}>
        {items.map((item, index) => (
          <li key={`${item.type}-${item.page ?? index}`} className={cell()}>
            {renderItem(item)}
          </li>
        ))}
      </ul>
    </nav>
  );
});

export const Pagination = Object.assign(PaginationRoot, {
  Item: PaginationItem,
});
