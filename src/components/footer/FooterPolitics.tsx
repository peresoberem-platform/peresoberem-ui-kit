import { clsx } from 'clsx';
import type { HTMLAttributes, ReactNode } from 'react';

import { Text } from '../typography';

import styles from './FooterPolitics.module.scss';

export interface FooterPoliticsProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  children: ReactNode;
  href?: string;
  target?: string;
  rel?: string;
}

export const FooterPolitics = ({ children, className, ...rest }: FooterPoliticsProps) => (
  <span className={clsx(styles.root, className)}>
    <Text.Service.LinksMenu className={styles.link} {...rest}>
      {children}
    </Text.Service.LinksMenu>
  </span>
);
