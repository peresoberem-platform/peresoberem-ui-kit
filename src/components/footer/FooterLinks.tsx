import { clsx } from 'clsx';
import type { HTMLAttributes, ReactNode } from 'react';

import { Text } from '../typography';

import styles from './FooterLinks.module.scss';

export type FooterLinkItem = {
  label: ReactNode;
  value: ReactNode;
  href?: string;
};

export interface FooterLinksProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  items: FooterLinkItem[];
}

export const FooterLinks = ({ items, className, ...rest }: FooterLinksProps) => (
  <ul className={clsx(styles.root, className)} {...rest}>
    {items.map((item, i) => (
      <li key={i} className={styles.item}>
        <Text.Service.LinksMenu as="span" className={styles.label}>
          {item.label}
        </Text.Service.LinksMenu>{' '}
        <Text.Service.LinksMenu
          as={item.href != null ? 'a' : 'span'}
          href={item.href}
          className={styles.value}
        >
          {item.value}
        </Text.Service.LinksMenu>
      </li>
    ))}
  </ul>
);
