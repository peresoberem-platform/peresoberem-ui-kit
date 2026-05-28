import { IconArrowDown20x10PxFull } from '../../icons';

import styles from './CaretCategoryIcon.module.css';

export type CaretDirection = 'up' | 'down' | 'left' | 'right';

/** Все базовые тона из `index.css` (`--color-*-base` + problem). */
export type CaretCategory =
  | 'problem'
  | 'subjects'
  | 'after'
  | 'departments'
  | 'rules'
  | 'ally'
  | 'opposite'
  | 'solution'
  | 'reasons'
  | 'stages'
  | 'costs'
  | 'result';

export type CaretVariant = 'plain' | 'circle';

export const CARET_CATEGORY_TYPES: CaretCategory[] = [
  'problem',
  'subjects',
  'after',
  'departments',
  'rules',
  'ally',
  'opposite',
  'solution',
  'reasons',
  'stages',
  'costs',
  'result',
];

const toneClass: Record<CaretCategory, string> = {
  problem: styles.toneProblem,
  subjects: styles.toneSubjects,
  after: styles.toneAfter,
  departments: styles.toneDepartments,
  rules: styles.toneRules,
  ally: styles.toneAlly,
  opposite: styles.toneOpposite,
  solution: styles.toneSolution,
  reasons: styles.toneReasons,
  stages: styles.toneStages,
  costs: styles.toneCosts,
  result: styles.toneResult,
};

const directionRotate: Record<CaretDirection, string> = {
  down: 'rotate(90deg)',
  up: 'rotate(270deg)',
  left: 'rotate(180deg)',
  right: 'rotate(0deg)',
};

export interface CaretCategoryIconProps {
  direction?: CaretDirection;
  category?: CaretCategory;
  variant?: CaretVariant;
  className?: string;
  'aria-label'?: string;
  'aria-hidden'?: boolean;
}

/**
 * Каретка из `Name=Arrow Down, Size=20х10 px, Type=Full.svg` (4754:19105).
 * `plain` — заливка стрелки цветом тона; `circle` — круг **20px** цветом тона, белая стрелка по центру (глиф чуть меньше, чтобы не упиралась в край).
 */
export const CaretCategoryIcon = ({
  direction = 'right',
  category = 'subjects',
  variant = 'plain',
  className,
  'aria-label': ariaLabel,
  'aria-hidden': ariaHidden,
}: CaretCategoryIconProps) => {
  const rootMods = [
    styles.root,
    toneClass[category],
    variant === 'circle' ? styles.rootCircle : styles.rootPlain,
    className,
  ].filter(Boolean);

  const hideFromA11y = ariaHidden ?? !ariaLabel;

  return (
    <span
      className={rootMods.join(" ")}
      role={ariaLabel ? "img" : undefined}
      aria-label={ariaLabel}
      aria-hidden={hideFromA11y ? true : undefined}
    >
      <span
        className={styles.glyph}
        style={{
          transform: directionRotate[direction],
          transformOrigin: "center center",
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="8"
          height="12"
          viewBox="0 0 8 12"
          fill="none"
        >
          <path d="M8 6L0 0L0 12L8 6Z" fill="white" />
        </svg>
      </span>
    </span>
  );
};
