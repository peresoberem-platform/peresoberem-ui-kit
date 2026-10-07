import { clsx } from 'clsx';
import type { HTMLAttributes } from 'react';

import { Icon } from '../../icons';

import styles from './Pagination.module.scss';

type PageItem = number | 'gap';

/**
 * Первая, последняя, текущая и её соседи; всё между ними схлопывается.
 * Разрыв ровно в одну страницу показываем номером — многоточие вместо
 * единственной страницы заняло бы столько же места, но кликнуть было бы нельзя.
 */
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
  /** Текущая страница, нумерация с единицы */
  page: number;
  totalPages: number;
  onPageChange?: (page: number) => void;
  /** Сколько страниц показывать по обе стороны от текущей */
  siblingCount?: number;
  prevAriaLabel?: string;
  nextAriaLabel?: string;
  /** Подпись для скринридера на всём блоке */
  'aria-label'?: string;
}

/**
 * Пагинация. Со `totalPages` меньше двух не рендерится: листать нечего.
 */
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
        <Icon.Arrow direction="left" size={20} variant="stroke" aria-hidden />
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
        <Icon.Arrow direction="right" size={20} variant="stroke" aria-hidden />
      </button>
    </nav>
  );
};
