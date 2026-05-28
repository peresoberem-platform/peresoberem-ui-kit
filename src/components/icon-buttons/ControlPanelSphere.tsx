import styles from './ControlPanelSphere.module.css';
import type { CaretCategory } from '../navigation/CaretCategoryIcon';

export type ControlPanelSphereState =
  | 'active'
  | 'hover'
  | 'disactive'
  | 'disactiveHover'
  | 'canceled';
export type ControlPanelSphereSize = 'small' | 'full';
export type ControlPanelSphereType = CaretCategory;

export interface ControlPanelSphereProps {
  state?: ControlPanelSphereState;
  size?: ControlPanelSphereSize;
  type?: ControlPanelSphereType;
  text?: string;
  className?: string;
}

const stateClass: Record<ControlPanelSphereState, string> = {
  active: styles.stateActive,
  hover: styles.stateHover,
  disactive: styles.stateDisactive,
  disactiveHover: styles.stateDisactiveHover,
  canceled: styles.stateCanceled,
};

const typeClass: Record<ControlPanelSphereType, string> = {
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
};

export const ControlPanelSphere = ({
  state = 'active',
  size = 'full',
  type = 'problem',
  text = 'Все сферы',
  className,
}: ControlPanelSphereProps) => {
  const isFull = size === 'full';
  const showText = isFull;
  const isInteractive = state !== 'canceled';

  return (
    <div
      className={[
        styles.root,
        isFull ? styles.sizeFull : styles.sizeSmall,
        stateClass[state],
        typeClass[type],
        isInteractive ? styles.interactive : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span className={styles.dot} aria-hidden />
      {showText ? <span className={styles.label}>{text}</span> : null}
    </div>
  );
};
