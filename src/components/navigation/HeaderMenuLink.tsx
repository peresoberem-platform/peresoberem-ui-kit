import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { clsx } from 'clsx';

import ArrowDownFullIcon from '../../icons/ArrowDownFull';
import { Text } from '../typography';

import styles from './HeaderMenuLink.module.scss';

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
      <Text variant="linksMenu" as="span" className={styles.label}>
        {children}
      </Text>
      {showDropdown && (
        <span className={styles.caret} aria-hidden>
          <ArrowDownFullIcon style={{ width: 20, height: 10 }} />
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
