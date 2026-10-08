import { clsx } from 'clsx';

import { Icon, type IconVariant } from '../../icons';

import styles from './PlusCategoryButton.module.scss';

export type PlusCategoryType =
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

export type PlusCategoryTypeInput = PlusCategoryType | 'afterRisk';

export const PLUS_CATEGORY_TYPES: PlusCategoryType[] = [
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

export type PlusCategoryButtonSize = 's' | 'm' | 'l';

export type PlusCategoryButtonVariant = 'filled' | 'outlined';

function resolveCategory(category: PlusCategoryTypeInput): PlusCategoryType {
  return category === 'afterRisk' ? 'after' : category;
}

const typeClass: Record<PlusCategoryType, string> = {
  subjects: styles.subjects,
  after: styles.after,
  departments: styles.departments,
  rules: styles.rules,
  ally: styles.ally,
  opposite: styles.opposite,
  solution: styles.solution,
  reasons: styles.reasons,
  stages: styles.stages,
  costs: styles.costs,
  result: styles.result,
};

const sideBySize: Record<PlusCategoryButtonSize, number> = {
  s: 20,
  m: 40,
  l: 80,
};

const glyphVariant: Record<PlusCategoryButtonVariant, IconVariant> = {
  filled: 'full',
  outlined: 'stroke',
};

export interface PlusCategoryButtonProps {
  category?: PlusCategoryTypeInput;
  size?: PlusCategoryButtonSize;
  variant?: PlusCategoryButtonVariant;
  className?: string;
  disabled?: boolean;
  title?: string;
  'aria-label'?: string;
  onClick?: () => void;
}

export const PlusCategoryButton = ({
  category = 'subjects',
  size = 'm',
  variant = 'filled',
  className,
  disabled,
  title,
  'aria-label': ariaLabel = 'Добавить',
  onClick,
}: PlusCategoryButtonProps) => {
  const resolved = resolveCategory(category);
  const side = sideBySize[size];

  return (
    <button
      type="button"
      className={clsx(styles.root, typeClass[resolved], className)}
      style={{ width: side, height: side, minWidth: side, minHeight: side }}
      disabled={disabled}
      title={title}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      <span className={styles.glyph}>
        <Icon.Plus size={side} variant={glyphVariant[variant]} aria-hidden />
      </span>
    </button>
  );
};
