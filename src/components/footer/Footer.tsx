import { clsx } from 'clsx';
import type { HTMLAttributes, ReactNode } from 'react';

import { FooterCopyright } from './FooterCopyright';
import { FooterLinks, type FooterLinkItem } from './FooterLinks';
import { FooterMenu, type FooterMenuItem } from './FooterMenu';
import { FooterPolitics } from './FooterPolitics';
import { FooterSocials } from './FooterSocials';

import styles from './Footer.module.scss';

export interface FooterProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  menu?: FooterMenuItem[];
  links?: FooterLinkItem[];
  socials?: ReactNode[];
  copyright?: ReactNode;
  politicsLabel?: ReactNode;
  politicsHref?: string;
}

export const Footer = ({
  menu,
  links,
  socials,
  copyright,
  politicsLabel = 'Политика конфиденциальности',
  politicsHref,
  className,
  ...rest
}: FooterProps) => (
  <footer className={clsx(styles.root, className)} {...rest}>
    <div className={styles.inner}>
      <div className={styles.top}>
        {menu != null && menu.length > 0 && <FooterMenu className={styles.menu} items={menu} />}
        {links != null && links.length > 0 && <FooterLinks className={styles.links} items={links} />}
        {socials != null && socials.length > 0 && (
          <FooterSocials className={styles.socials} items={socials} />
        )}
      </div>

      {(copyright != null || politicsHref != null) && (
        <div className={styles.bottom}>
          {copyright != null && (
            <FooterCopyright className={styles.copyright}>{copyright}</FooterCopyright>
          )}
          {politicsHref != null && (
            <FooterPolitics className={styles.politics} href={politicsHref}>
              {politicsLabel}
            </FooterPolitics>
          )}
        </div>
      )}
    </div>
  </footer>
);
