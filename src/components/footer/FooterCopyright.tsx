import { clsx } from 'clsx';
import type { HTMLAttributes, ReactNode } from 'react';

import { Text } from '../typography';

import styles from './FooterCopyright.module.scss';

export interface FooterCopyrightProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  children: ReactNode;
}

export const FooterCopyright = ({ children, className, ...rest }: FooterCopyrightProps) => (
  <div className={clsx(styles.root, className)} {...rest}>
    <Text variant="text" as="p" className={styles.text}>
      {children}
    </Text>
  </div>
);
