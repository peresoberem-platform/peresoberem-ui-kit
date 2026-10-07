import { clsx } from 'clsx';
import styles from './ControlPanelSphere.module.scss';
import type { CaretCategory } from '../navigation/CaretCategoryIcon';

export type ControlPanelSphereVariant =
  | 'active'
  | 'hover'
  | 'inactive'
  | 'inactiveHover'
  | 'canceled'
  | 'empty';
export type ControlPanelSphereSize = 'small' | 'full';
export type ControlPanelSphereCategory =
  | CaretCategory
  | 'if'
  | 'positive'
  | 'famousSolutions'
  | 'risks';

export const CONTROL_PANEL_SPHERE_TYPES: ControlPanelSphereCategory[] = [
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

export interface ControlPanelSphereProps {
  variant?: ControlPanelSphereVariant;
  size?: ControlPanelSphereSize;
  category?: ControlPanelSphereCategory;
  text?: string;
  className?: string;
  /** С обработчиком чип рендерится кнопкой; без него — неинтерактивным div */
  onClick?: () => void;
  disabled?: boolean;
  title?: string;
}

const variantClass: Record<ControlPanelSphereVariant, string> = {
  active: styles.stateActive,
  hover: styles.stateHover,
  inactive: styles.stateInactive,
  inactiveHover: styles.stateInactiveHover,
  canceled: styles.stateCanceled,
  empty: styles.stateEmpty,
};

const categoryClass: Record<ControlPanelSphereCategory, string> = {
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

export const ControlPanelSphere = ({
  variant = 'active',
  size = 'full',
  category = 'problem',
  text = 'Все сферы',
  className,
  onClick,
  disabled,
  title,
}: ControlPanelSphereProps) => {
  const isFull = size === 'full';
  const isInteractive = variant !== 'canceled';

  const rootClass = clsx(
    styles.root,
    isFull ? styles.sizeFull : styles.sizeSmall,
    variantClass[variant],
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
