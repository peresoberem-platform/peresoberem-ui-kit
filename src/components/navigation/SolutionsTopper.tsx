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
  /** Клик по вкладке «Проблема». Без обработчика вкладка остаётся неинтерактивной. */
  onProblemClick?: () => void;
  solutionsLabel?: string;
  /** Блок решений встаёт первым, вкладка «Проблема» уходит вправо */
  solutionsFirst?: boolean;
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
  onProblemClick,
  solutionsLabel = 'Решения',
  solutionsFirst = false,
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

  const problemTab = onProblemClick ? (
    <button
      type="button"
      className={clsx(styles.tabProblem, styles.tabProblemInteractive)}
      onClick={onProblemClick}
    >
      {problemLabel}
    </button>
  ) : (
    <div className={styles.tabProblem}>{problemLabel}</div>
  );

  const solutionsTab = (
    <div className={styles.tabSolutions}>
      <span className={styles.solutionsLabel}>{solutionsLabel}</span>
      {solutions.map((solution, index) => {
        const isActive = solution.id === activeSolutionId;
        return (
          <button
            key={solution.id}
            type="button"
            className={clsx(styles.solutionTab, isActive && styles.solutionTabActive)}
            aria-current={isActive ? 'true' : undefined}
            onClick={() => handleSelect(solution, index)}
          >
            {solution.label}
          </button>
        );
      })}
    </div>
  );

  // Порядок меняем в разметке, а не через CSS order: иначе порядок обхода
  // с клавиатуры разошёлся бы с тем, что видно на экране.
  return (
    <div className={clsx(styles.root, className)} {...rest}>
      <div className={styles.tabs}>
        {solutionsFirst ? (
          <>
            {solutionsTab}
            {problemTab}
          </>
        ) : (
          <>
            {problemTab}
            {solutionsTab}
          </>
        )}
      </div>

      {showIconPanel && (
        <div className={styles.iconPanel}>
          <ControlPanelIcon
            icon="instruction"
            className={styles.iconInstruction}
            onClick={onInstructionClick}
            aria-label="Инструкция"
          />
          <ControlPanelIcon
            icon="online"
            className={styles.iconOnline}
            onClick={onOnlineClick}
            aria-label="Онлайн"
          />
          <ControlPanelIcon
            icon="tipsOn"
            className={styles.iconTips}
            onClick={onTipsClick}
            aria-label="Подсказки"
          />
        </div>
      )}
    </div>
  );
};
