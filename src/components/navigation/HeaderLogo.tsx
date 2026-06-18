import { IconExpert40PxLine } from '../../icons';

import styles from './HeaderLogo.module.css';

export type HeaderLogoVariant = 'full' | 'short';

export type HeaderLogoProps = {
  variant?: HeaderLogoVariant;
  /** Подпись wordmark для `variant="full"` */
  label?: string;
  className?: string;
  'aria-label'?: string;
};

/**
 * Логотип шапки (Figma: Top Logo — Full 5142:21409 / Short 5156:22646).
 */
export const HeaderLogo = ({
  variant = 'short',
  label = 'пересоберём',
  className,
  'aria-label': ariaLabel = 'пересоберём',
}: HeaderLogoProps) => {
  if (variant === 'full') {
    return (
      <div className={[styles.full, className].filter(Boolean).join(' ')} role="img" aria-label={ariaLabel}>
        <span className={styles.wordmark}>{label}</span>
      </div>
    );
  }

  return (
    <div className={[styles.short, className].filter(Boolean).join(' ')} role="img" aria-label={ariaLabel}>
      <span className={styles.glyph}>
        <IconExpert40PxLine width={30} height={30} aria-hidden />
      </span>
    </div>
  );
};
