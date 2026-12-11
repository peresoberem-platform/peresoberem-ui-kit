import { clsx } from 'clsx';
import type { HTMLAttributes } from 'react';

import ArrowLeftStrokeIcon from '../../icons/ArrowLeftStroke';
import ArrowRightStrokeIcon from '../../icons/ArrowRightStroke';

import styles from './Pagination.module.scss';

type PageItem = number | 'gap';

function buildPages(page: number, totalPages: number, siblingCount: number): PageItem[] {
  const shown = new Set<number>([1, totalPages]);

  for (let candidate = page - siblingCount; candidate <= page + siblingCount; candidate += 1) {
    if (candidate >= 1 && candidate <= totalPages) shown.add(candidate);
  }

  const sorted = [...shown].sort((left, right) => left - right);
  const items: PageItem[] = [];

  sorted.forEach((value, index) => {
    const previous = sorted[index - 1];

    if (previous !== undefined && value - previous > 1) {
      items.push(value - previous === 2 ? value - 1 : 'gap');
    }

    items.push(value);
  });

  return items;
}

export interface PaginationProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange' | 'children'> {
  page: number;
  totalPages: number;
  onPageChange?: (page: number) => void;

  siblingCount?: number;
  prevAriaLabel?: string;
  nextAriaLabel?: string;

  'aria-label'?: string;
}

export const Pagination = ({
  page,
  totalPages,
  onPageChange,
  siblingCount = 1,
  prevAriaLabel = 'Предыдущая страница',
  nextAriaLabel = 'Следующая страница',
  'aria-label': ariaLabel = 'Страницы',
  className,
  ...rest
}: PaginationProps) => {
  if (totalPages < 2) return null;

  const currentPage = Math.min(Math.max(page, 1), totalPages);
  const items = buildPages(currentPage, totalPages, siblingCount);

  const goTo = (target: number) => {
    if (target === currentPage || target < 1 || target > totalPages) return;

    onPageChange?.(target);
  };

  return (
    <nav className={clsx(styles.root, className)} aria-label={ariaLabel} {...rest}>
      <button
        type="button"
        className={styles.arrow}
        aria-label={prevAriaLabel}
        disabled={currentPage <= 1}
        onClick={() => goTo(currentPage - 1)}
      >
        <ArrowLeftStrokeIcon aria-hidden style={{ width: 20, height: 20 }} />
      </button>

      {items.map((item, index) =>
        item === 'gap' ? (
          <span key={`gap-${index}`} className={styles.gap} aria-hidden>
            ...
          </span>
        ) : (
          <button
            key={item}
            type="button"
            className={clsx(styles.page, item === currentPage && styles.pageCurrent)}
            aria-label={`Страница ${item}`}
            aria-current={item === currentPage ? 'page' : undefined}
            onClick={() => goTo(item)}
          >
            {item}
          </button>
        ),
      )}

      <button
        type="button"
        className={styles.arrow}
        aria-label={nextAriaLabel}
        disabled={currentPage >= totalPages}
        onClick={() => goTo(currentPage + 1)}
      >
        <ArrowRightStrokeIcon aria-hidden style={{ width: 20, height: 20 }} />
      </button>
    </nav>
  );
};
