import { useState } from 'react';
import { clsx } from 'clsx';
import type { HTMLAttributes } from 'react';

import { ControlPanelIcon } from '../icon-buttons/ControlPanelIcon';

import styles from './SolutionsTopper.module.css';

export type SolutionsTopperSolution = {
  id: string;
  label: string;
};

export type SolutionsTopperProps = {
  /** Список вкладок-решений */
  solutions: SolutionsTopperSolution[];
  /** Контролируемый id активного решения */
  activeSolutionId?: string;
  /** Начальное решение (неконтролируемый режим) */
  defaultActiveSolutionId?: string;
  /** Смена активного решения */
  onSolutionChange?: (solution: SolutionsTopperSolution, index: number) => void;
  problemLabel?: string;
  solutionsLabel?: string;
  showIconPanel?: boolean;
  onInstructionClick?: () => void;
  onOnlineClick?: () => void;
  onTipsClick?: () => void;
  className?: string;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children'>;

/**
 * Топпер «Проблема / Решения» (Figma: 4646:22145).
 */
export const SolutionsTopper = ({
  solutions,
  activeSolutionId: activeSolutionIdProp,
  defaultActiveSolutionId,
  onSolutionChange,
  problemLabel = 'Проблема',
  solutionsLabel = 'Решения',
  showIconPanel = true,
  onInstructionClick,
  onOnlineClick,
  onTipsClick,
  className,
  ...rest
}: SolutionsTopperProps) => {
  const [internalActiveId, setInternalActiveId] = useState(
    () => defaultActiveSolutionId ?? solutions[0]?.id ?? '',
  );

  const isControlled = activeSolutionIdProp !== undefined;
  const activeSolutionId = isControlled ? activeSolutionIdProp : internalActiveId;

  const handleSelect = (solution: SolutionsTopperSolution, index: number) => {
    if (!isControlled) {
      setInternalActiveId(solution.id);
    }
    onSolutionChange?.(solution, index);
  };

  return (
    <div className={clsx(styles.root, className)} {...rest}>
      <div className={styles.tabs}>
        <div className={styles.tabProblem}>{problemLabel}</div>

        <div className={styles.tabSolutions}>
          <span className={styles.solutionsLabel}>{solutionsLabel}</span>
          {solutions.map((solution, index) => {
            const isActive = solution.id === activeSolutionId;
            return (
              <button
                key={solution.id}
                type="button"
                className={[styles.solutionTab, isActive && styles.solutionTabActive]
                  .filter(Boolean)
                  .join(' ')}
                aria-current={isActive ? 'true' : undefined}
                onClick={() => handleSelect(solution, index)}
              >
                {solution.label}
              </button>
            );
          })}
        </div>
      </div>

      {showIconPanel && (
        <div className={styles.iconPanel}>
          <ControlPanelIcon
            name="instruction"
            className={styles.iconInstruction}
            onClick={onInstructionClick}
            aria-label="Инструкция"
          />
          <ControlPanelIcon
            name="online"
            className={styles.iconOnline}
            onClick={onOnlineClick}
            aria-label="Онлайн"
          />
          <ControlPanelIcon
            name="tipsOn"
            className={styles.iconTips}
            onClick={onTipsClick}
            aria-label="Подсказки"
          />
        </div>
      )}
    </div>
  );
};
