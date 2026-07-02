import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { clsx } from 'clsx';

import { IconArrowDown20x10PxFull } from '../../icons';
import { Text } from '../typography';

import styles from './HeaderMenuLink.module.css';

type HeaderMenuLinkA11yProps = Pick<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'aria-expanded' | 'aria-haspopup' | 'aria-controls'
>;

export type HeaderMenuLinkProps = {
  children: ReactNode;
  showDropdown?: boolean;
  className?: string;
  href?: string;
  onClick?: () => void;
  'aria-label'?: string;
} & HeaderMenuLinkA11yProps;

/**
 * Ссылка меню шапки (Figma: Menu Links — Main / Title list).
 */
export const HeaderMenuLink = ({
  children,
  showDropdown = false,
  className,
  href,
  onClick,
  'aria-label': ariaLabel,
  'aria-expanded': ariaExpanded,
  'aria-haspopup': ariaHasPopup,
  'aria-controls': ariaControls,
}: HeaderMenuLinkProps) => {
  const content = (
    <>
      <Text.Service.LinksMenu as="span" className={styles.label}>
        {children}
      </Text.Service.LinksMenu>
      {showDropdown && (
        <span className={styles.caret} aria-hidden>
          <IconArrowDown20x10PxFull width={20} height={10} />
        </span>
      )}
    </>
  );

  if (href != null) {
    return (
      <a
        className={clsx(styles.root, className)}
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        aria-expanded={ariaExpanded}
        aria-haspopup={ariaHasPopup}
        aria-controls={ariaControls}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={clsx(styles.root, className)}
      onClick={onClick}
      aria-label={ariaLabel}
      aria-expanded={ariaExpanded}
      aria-haspopup={ariaHasPopup}
      aria-controls={ariaControls}
    >
      {content}
    </button>
  );
};
