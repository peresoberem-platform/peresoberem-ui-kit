import { clsx } from 'clsx';
import { Icon } from '../../icons';

import styles from './HeaderLogo.module.scss';

export type HeaderLogoVariant = 'full' | 'short';

export type HeaderLogoProps = {
  variant?: HeaderLogoVariant;
  /** Подпись wordmark для `variant="full"` */
  label?: string;
  className?: string;
  'aria-label'?: string;
  'aria-hidden'?: boolean | 'true' | 'false';
};

/**
 * Логотип шапки (Figma: Top Logo — Full 5142:21409 / Short 5156:22646).
 */
export const HeaderLogo = ({
  variant = 'short',
  label = 'пересоберём',
  className,
  'aria-label': ariaLabel = 'пересоберём',
  'aria-hidden': ariaHidden,
}: HeaderLogoProps) => {
  if (variant === 'full') {
    return (
      <div className={clsx(styles.full, className)} role="img" aria-label={ariaLabel} aria-hidden={ariaHidden}>
        <Icon.Logo aria-hidden />
        <span className={styles.wordmark}>{label}</span>
      </div>
    );
  }

  return (
    <div className={clsx(styles.short, className)} role="img" aria-label={ariaLabel} aria-hidden={ariaHidden}>
      <Icon.Logo aria-hidden />
    </div>
  );
};
