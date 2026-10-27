import { clsx } from 'clsx';
import type { HTMLAttributes, ReactNode } from 'react';

import { Text } from '../typography';

import styles from './FooterMenu.module.scss';

export type FooterMenuItem = {
  label: ReactNode;
  href?: string;
  onClick?: () => void;
};

export interface FooterMenuProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  items: FooterMenuItem[];
  ariaLabel?: string;
}

export const FooterMenu = ({
  items,
  ariaLabel = 'Разделы сайта',
  className,
  ...rest
}: FooterMenuProps) => (
  <nav className={clsx(styles.root, className)} aria-label={ariaLabel} {...rest}>
    <ul className={styles.list}>
      {items.map((item, i) => (
        <li key={i} className={styles.item}>
          {item.href != null ? (
            <a className={styles.link} href={item.href} onClick={item.onClick}>
              <Text.Service.LinksMenu as="span">{item.label}</Text.Service.LinksMenu>
            </a>
          ) : (
            <button type="button" className={styles.link} onClick={item.onClick}>
              <Text.Service.LinksMenu as="span">{item.label}</Text.Service.LinksMenu>
            </button>
          )}
        </li>
      ))}
    </ul>
  </nav>
);
