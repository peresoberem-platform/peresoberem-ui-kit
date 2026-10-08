import { clsx } from 'clsx';

import { Icon } from '../../icons';

import styles from './ChevronCircleButton.module.scss';

export type ChevronCircleDirection = 'up' | 'right' | 'down' | 'left';

/** `emerald` — зелёный круг с белым шевроном; `white` — белый круг с зелёным. */
export type ChevronCircleTone = 'emerald' | 'white';

const directionClass: Record<ChevronCircleDirection, string> = {
  up: styles.up,
  right: styles.right,
  down: styles.down,
  left: styles.left,
};

const toneClass: Record<ChevronCircleTone, string> = {
  emerald: styles.toneEmerald,
  white: styles.toneWhite,
};

const ARIA_LABEL: Record<ChevronCircleDirection, string> = {
  up: 'Вверх',
  right: 'Вперёд',
  down: 'Вниз',
  left: 'Назад',
};

export interface ChevronCircleButtonProps {
  direction?: ChevronCircleDirection;
  tone?: ChevronCircleTone;
  className?: string;
  disabled?: boolean;
  title?: string;
  'aria-label'?: string;
  onClick?: () => void;
}

/**
 * Круглая кнопка 80px с шевроном (`Chevron Up, 50х30, Full`).
 *
 * Все четыре направления — один глиф, повёрнутый CSS: так они заведомо
 * одинаковы по толщине и посадке, чего не гарантируют отдельные рисунки.
 */
export const ChevronCircleButton = ({
  direction = 'up',
  tone = 'emerald',
  className,
  disabled,
  title,
  'aria-label': ariaLabel,
  onClick,
}: ChevronCircleButtonProps) => (
  <button
    type="button"
    className={clsx(styles.root, toneClass[tone], className)}
    disabled={disabled}
    title={title}
    aria-label={ariaLabel ?? ARIA_LABEL[direction]}
    onClick={onClick}
  >
    <span className={clsx(styles.glyph, directionClass[direction])}>
      <Icon.ChevronUp size={[50, 30]} variant="full" aria-hidden />
    </span>
  </button>
);
