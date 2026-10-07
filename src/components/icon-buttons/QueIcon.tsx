import { clsx } from 'clsx';
import { Icon } from '../../icons';

import styles from './QueIcon.module.scss';

export type QueIconStyle = 'line' | 'stroke';
export type QueIconVariant = 'base' | 'inactive';

const variantClass: Record<QueIconVariant, string> = {
  base: styles.stateBase,
  inactive: styles.stateInactive,
};

export interface QueIconProps {
  icon?: QueIconStyle;
  variant?: QueIconVariant;
  className?: string;
  onClick?: () => void;
}

export const QueIcon = ({
  icon = 'line',
  variant = 'base',
  className,
  onClick,
}: QueIconProps) => {
  const isDisabled = variant === 'inactive';

  return (
    <button
      type="button"
      className={clsx(styles.root, variantClass[variant], className)}
      disabled={isDisabled}
      aria-label="que"
      onClick={onClick}
    >
      <span className={styles.glyph}>
        <Icon.Que size={40} variant={icon} aria-hidden />
      </span>
    </button>
  );
};
