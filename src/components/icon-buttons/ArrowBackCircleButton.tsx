import { clsx } from 'clsx';
import { IconArrowBack40PxLine } from '../../icons';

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

/**
 * Стрелка назад в круге 40px (`Name=Arrow Back, Size=40 px, Type=Line`).
 * `full` — только заливка. `stroke` — в покое то же без обводки; при нажатии (`:active`) — белый border (outlined).
 */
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
        <IconArrowBack40PxLine width={40} height={40} aria-hidden />
      </span>
    </button>
  );
};
