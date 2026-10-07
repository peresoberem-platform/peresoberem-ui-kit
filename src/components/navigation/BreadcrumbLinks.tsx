import type { HTMLAttributes, ReactNode } from 'react';
import { clsx } from 'clsx';

import styles from './BreadcrumbLinks.module.scss';

export type BreadcrumbLinkItem = {
  id: string;
  label: ReactNode;
  href?: string;
  onClick?: () => void;
};

export type BreadcrumbLinksProps = {
  items: BreadcrumbLinkItem[];
  separator?: ReactNode;
  className?: string;
} & Omit<HTMLAttributes<HTMLElement>, 'children'>;

/**
 * Ссылки в формате breadcrumbs (Figma: 4914:49173).
 */
export const BreadcrumbLinks = ({
  items,
  separator = '|',
  className,
  ...rest
}: BreadcrumbLinksProps) => {
  return (
    <nav className={clsx(styles.root, className)} aria-label="Breadcrumb" {...rest}>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <span key={item.id} className={styles.segment}>
            {item.href != null ? (
              <a className={styles.itemLink} href={item.href}>
                {item.label}
              </a>
            ) : item.onClick != null ? (
              <button type="button" className={styles.itemButton} onClick={item.onClick}>
                {item.label}
              </button>
            ) : (
              <span className={styles.itemText}>{item.label}</span>
            )}
            {!isLast && (
              <span className={styles.separator} aria-hidden>
                {separator}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
};
