import { clsx } from 'clsx';
import type { ComponentType } from 'react';

import type { IconProps } from '../../icons';
import {
  IconPlus20PxFull,
  IconPlus20PxStroke,
  IconPlus40PxFull,
  IconPlus40PxStroke,
  IconPlus80PxFull,
  IconPlus80PxStroke,
} from '../../icons';

import styles from './PlusCategoryButton.module.css';

/** Категории из `index.css`: Subjects → Result (`--color-*-base`). */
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

/** Поддержка старого имени; внутри приводится к `after`. */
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

export type PlusCategoryButtonSize = 'small' | 'medium' | 'super';

/** `filled` — Type=Full; `outlined` — Type=Stroke (контур и плюс одного цвета категории, без заливки центра). */
export type PlusCategoryButtonVariant = 'filled' | 'outlined';

type PlusGlyph = ComponentType<IconProps>;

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

const sizeConfig: Record<
  PlusCategoryButtonVariant,
  Record<PlusCategoryButtonSize, { side: number; Icon: PlusGlyph }>
> = {
  filled: {
    small: { side: 20, Icon: IconPlus20PxFull },
    medium: { side: 40, Icon: IconPlus40PxFull },
    super: { side: 80, Icon: IconPlus80PxFull },
  },
  outlined: {
    small: { side: 20, Icon: IconPlus20PxStroke },
    medium: { side: 40, Icon: IconPlus40PxStroke },
    super: { side: 80, Icon: IconPlus80PxStroke },
  },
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

/**
 * Плюс из `Name=Plus, Size=* px` — Full (заливка) или Stroke (контур).
 * Цвет — `--color-<category>-base` в `index.css` (от subjects до result).
 */
export const PlusCategoryButton = ({
  category = 'subjects',
  size = 'medium',
  variant = 'filled',
  className,
  disabled,
  title,
  'aria-label': ariaLabel = 'Добавить',
  onClick,
}: PlusCategoryButtonProps) => {
  const resolved = resolveCategory(category);
  const { side, Icon } = sizeConfig[variant][size];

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
        <Icon width={side} height={side} aria-hidden />
      </span>
    </button>
  );
};
