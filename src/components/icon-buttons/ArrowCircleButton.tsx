import { clsx } from 'clsx';

import { Icon, type ArrowDirection } from '../../icons';

import styles from './IconCircleButton.module.css';

export type ArrowCircleButtonVariant =
  | 'emerald40Filled'
  | 'grey40Filled'
  | 'white40Outline'
  | 'white40OutlineInset'
  | 'emerald40FilledInset';

const variantClass: Record<ArrowCircleButtonVariant, string> = {
  emerald40Filled: styles.emerald40Filled,
  grey40Filled: styles.grey40Filled,
  white40Outline: styles.white40Outline,
  white40OutlineInset: styles.white40OutlineInset,
  emerald40FilledInset: styles.emerald40FilledInset,
};

export interface ArrowCircleButtonProps {
  /** Куда смотрит стрелка */
  direction?: ArrowDirection;
  variant?: ArrowCircleButtonVariant;
  className?: string;
  disabled?: boolean;
  title?: string;
  'aria-label'?: string;
  'aria-expanded'?: boolean;
  onClick?: () => void;
}

/**
 * Стрелка в круге 40px. Направление задаётся пропом, а не выбором иконки:
 * внутри Icon.Arrow с size=20 и variant='stroke' — такой глиф есть у всех
 * четырёх направлений, поэтому иконка не поворачивается трансформом, а
 * берётся настоящая (`Name=Arrow …, Size=20 px, Type=Stroke`).
 */
export const ArrowCircleButton = ({
  direction = 'up',
  variant = 'white40Outline',
  className,
  disabled,
  title,
  'aria-label': ariaLabel = 'Свернуть',
  'aria-expanded': ariaExpanded,
  onClick,
}: ArrowCircleButtonProps) => (
  <button
    type="button"
    className={clsx(styles.button, variantClass[variant], className)}
    disabled={disabled}
    title={title}
    aria-label={ariaLabel}
    aria-expanded={ariaExpanded}
    onClick={onClick}
  >
    <span className={styles.icon}>
      <Icon.Arrow
        direction={direction}
        size={20}
        variant="stroke"
        aria-hidden
      />
    </span>
  </button>
);
