import { clsx } from 'clsx';
import type { ButtonHTMLAttributes } from 'react';
import { forwardRef } from 'react';

import { Icon, type IconVariant } from '../../icons';
import { BaseIconButton } from '../icon-buttons/BaseIconButton';

import styles from './AddCategoryButton.module.scss';

export type AddCategoryType =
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

export const ADD_CATEGORY_TYPES: AddCategoryType[] = [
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

export type AddCategoryButtonSize = 's' | 'm' | 'l';

export type AddCategoryButtonVariant = 'filled' | 'outlined';

const typeClass: Record<AddCategoryType, string> = {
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

const sideBySize: Record<AddCategoryButtonSize, number> = {
  s: 20,
  m: 40,
  l: 80,
};

const glyphVariant: Record<AddCategoryButtonVariant, IconVariant> = {
  filled: 'full',
  outlined: 'stroke',
};

export interface AddCategoryButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  category?: AddCategoryType;
  size?: AddCategoryButtonSize;
  variant?: AddCategoryButtonVariant;
}

export const AddCategoryButton = forwardRef<HTMLButtonElement, AddCategoryButtonProps>(
  function AddCategoryButton(
    {
      category = 'subjects',
      size = 'm',
      variant = 'filled',
      className,
      style,
      'aria-label': ariaLabel = 'Добавить',
      ...rest
    },
    ref,
  ) {
    const side = sideBySize[size];

    return (
      <BaseIconButton
        ref={ref}
        className={clsx(styles.root, typeClass[category], className)}
        style={{ width: side, height: side, minWidth: side, minHeight: side, ...style }}
        aria-label={ariaLabel}
        glyphClassName={styles.glyph}
        glyph={<Icon.Plus size={side} variant={glyphVariant[variant]} />}
        {...rest}
      />
    );
  },
);
