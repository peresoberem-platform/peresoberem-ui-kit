import { clsx } from 'clsx';
import styles from './CategoryMark.module.scss';

export type CategoryMarkVariant = 'active' | 'canceled' | 'empty';
export type CategoryMarkSize = 'small' | 'full';
export type CategoryMarkCategory =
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
  | 'result'
  | 'if'
  | 'positive'
  | 'famousSolutions'
  | 'risks';

export const CATEGORY_MARK_CATEGORIES: CategoryMarkCategory[] = [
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
  'if',
  'positive',
  'famousSolutions',
  'risks',
];

export interface CategoryMarkProps {
  variant?: CategoryMarkVariant;
  size?: CategoryMarkSize;
  category?: CategoryMarkCategory;
  text?: string;
  className?: string;

  onClick?: () => void;
  disabled?: boolean;
  title?: string;
}

const variantClass = {
  active: styles.stateActive,
  inactive: styles.stateInactive,
  canceled: styles.stateCanceled,
  empty: styles.stateEmpty,
};

const categoryClass: Record<CategoryMarkCategory, string> = {
  problem: styles.typeProblem,
  subjects: styles.typeSubjects,
  after: styles.typeAfter,
  departments: styles.typeDepartments,
  rules: styles.typeRules,
  ally: styles.typeAlly,
  opposite: styles.typeOpposite,
  solution: styles.typeSolution,
  reasons: styles.typeReasons,
  stages: styles.typeStages,
  costs: styles.typeCosts,
  result: styles.typeResult,
  if: styles.typeIf,
  positive: styles.typePositive,
  famousSolutions: styles.typeFamousSolutions,
  risks: styles.typeRisks,
};

export const CategoryMark = ({
  variant = 'active',
  size = 'full',
  category = 'problem',
  text = 'Все сферы',
  className,
  onClick,
  disabled,
  title,
}: CategoryMarkProps) => {
  const isFull = size === 'full';
  const visual = disabled ? 'inactive' : variant;
  const isInteractive = visual !== 'canceled';

  const rootClass = clsx(
    styles.root,
    isFull ? styles.sizeFull : styles.sizeSmall,
    variantClass[visual],
    categoryClass[category],
    isInteractive && styles.interactive,
    onClick != null && styles.button,
    className,
  );

  const content = (
    <>
      <span className={styles.dot} aria-hidden />
      {isFull ? <span className={styles.label}>{text}</span> : null}
    </>
  );

  if (onClick != null) {
    return (
      <button type="button" className={rootClass} onClick={onClick} disabled={disabled} title={title}>
        {content}
      </button>
    );
  }

  return (
    <div className={rootClass} title={title}>
      {content}
    </div>
  );
};
