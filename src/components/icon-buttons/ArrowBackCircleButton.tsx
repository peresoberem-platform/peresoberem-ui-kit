import { clsx } from 'clsx';
import { Icon } from '../../icons';

import styles from './ArrowBackCircleButton.module.scss';

export type ArrowBackCircleTone = 'emerald' | 'yellow';

export type ArrowBackCircleVariant = 'full' | 'stroke';

const variantClass: Record<
  ArrowBackCircleVariant,
  Record<ArrowBackCircleTone, string>
> = {
  full: {
    emerald: styles.fullEmerald,
    yellow: styles.fullYellow,
  },
  stroke: {
    emerald: styles.strokeEmerald,
    yellow: styles.strokeYellow,
  },
};

export interface ArrowBackCircleButtonProps {
  tone?: ArrowBackCircleTone;
  variant?: ArrowBackCircleVariant;
  className?: string;
  disabled?: boolean;
  title?: string;
  'aria-label'?: string;
  onClick?: () => void;
}

export const ArrowBackCircleButton = ({
  tone = 'emerald',
  variant = 'full',
  className,
  disabled,
  title,
  'aria-label': ariaLabel = 'Назад',
  onClick,
}: ArrowBackCircleButtonProps) => {
  return (
    <button
      type="button"
      className={clsx(styles.root, variantClass[variant][tone], className)}
      disabled={disabled}
      title={title}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      <span className={styles.glyph}>
        <Icon.ArrowBack size={40} variant="line" aria-hidden />
      </span>
    </button>
  );
};
