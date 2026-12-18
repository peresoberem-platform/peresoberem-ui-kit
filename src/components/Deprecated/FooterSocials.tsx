import { clsx } from 'clsx';
import type { HTMLAttributes, ReactNode } from 'react';

import styles from './FooterSocials.module.scss';

export interface FooterSocialsProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  items: ReactNode[];
}

export const FooterSocials = ({ items, className, ...rest }: FooterSocialsProps) => (
  <ul className={clsx(styles.root, className)} {...rest}>
    {items.map((item, i) => (
      <li key={i} className={styles.item}>
        {item}
      </li>
    ))}
  </ul>
);
