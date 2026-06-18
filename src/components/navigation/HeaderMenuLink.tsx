import type { ButtonHTMLAttributes, ReactNode } from 'react';

import { IconArrowDown20x10PxFull } from '../../icons';
import { Text } from '../typography/Text';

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
      <Text variant="linksMenu" as="span" className={styles.label}>
        {children}
      </Text>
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
        className={[styles.root, className].filter(Boolean).join(' ')}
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
      className={[styles.root, className].filter(Boolean).join(' ')}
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
