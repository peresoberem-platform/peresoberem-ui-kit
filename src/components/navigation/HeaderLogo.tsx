import { clsx } from 'clsx';
import LogoIcon from '../../icons/Logo';

import styles from './HeaderLogo.module.scss';

export type HeaderLogoVariant = 'full' | 'short';

export type HeaderLogoProps = {
  variant?: HeaderLogoVariant;

  label?: string;
  className?: string;
  'aria-label'?: string;
  'aria-hidden'?: boolean | 'true' | 'false';
};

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
        <LogoIcon aria-hidden style={{ width: 45, height: 40 }} />
        <span className={styles.wordmark}>{label}</span>
      </div>
    );
  }

  return (
    <div className={clsx(styles.short, className)} role="img" aria-label={ariaLabel} aria-hidden={ariaHidden}>
      <LogoIcon aria-hidden style={{ width: 45, height: 40 }} />
    </div>
  );
};
