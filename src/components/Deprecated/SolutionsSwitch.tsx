import { useLayoutEffect, useRef, useState } from 'react';
import { clsx } from 'clsx';
import type { HTMLAttributes } from 'react';

import InstructionIcon from '../../icons/Instruction';
import OnlineIcon from '../../icons/Online';
import TipsOnIcon from '../../icons/TipsOn';
import { IconButton } from '../Inputs/IconButton';

import styles from './SolutionsSwitch.module.scss';

const SWAP_DURATION_MS = 260;

export type SolutionsSwitchSolution = {
  id: string;
  label: string;
};

export type SolutionsSwitchProps = {
  solutions: SolutionsSwitchSolution[];

  activeSolutionId?: string;

  defaultActiveSolutionId?: string;

  onSolutionChange?: (solution: SolutionsSwitchSolution, index: number) => void;
  problemLabel?: string;

  onProblemClick?: () => void;
  solutionsLabel?: string;

  solutionsFirst?: boolean;
  showIconPanel?: boolean;
  onInstructionClick?: () => void;
  onOnlineClick?: () => void;
  onTipsClick?: () => void;
  className?: string;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children'>;

export const SolutionsSwitch = ({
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
}: SolutionsSwitchProps) => {
  const [internalActiveId, setInternalActiveId] = useState(
    () => defaultActiveSolutionId ?? solutions[0]?.id ?? '',
  );

  const problemRef = useRef<HTMLElement | null>(null);
  const solutionsRef = useRef<HTMLElement | null>(null);
  const offsets = useRef(new Map<HTMLElement, number>());
  const lastOrder = useRef(solutionsFirst);

  useLayoutEffect(() => {
    const nodes = [problemRef.current, solutionsRef.current].filter(
      (node): node is HTMLElement => node != null,
    );

    const shifts = nodes.map((node) => {
      const previous = offsets.current.get(node);
      const current = node.offsetLeft;

      offsets.current.set(node, current);

      return { node, shift: previous === undefined ? 0 : previous - current };
    });

    const orderChanged = lastOrder.current !== solutionsFirst;

    lastOrder.current = solutionsFirst;

    if (!orderChanged) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    shifts.forEach(({ node, shift }) => {
      if (shift === 0) return;

      node.style.zIndex = shift > 0 ? '1' : '0';
      node.style.transition = 'none';
      node.style.transform = `translateX(${shift}px)`;
    });

    void nodes[0]?.offsetWidth;

    shifts.forEach(({ node, shift }) => {
      if (shift === 0) return;

      node.style.transition = `transform ${SWAP_DURATION_MS}ms ease`;
      node.style.transform = '';
    });
  });

  const isControlled = activeSolutionIdProp !== undefined;
  const activeSolutionId = isControlled ? activeSolutionIdProp : internalActiveId;

  const handleSelect = (solution: SolutionsSwitchSolution, index: number) => {
    if (!isControlled) {
      setInternalActiveId(solution.id);
    }
    onSolutionChange?.(solution, index);
  };

  const problemTab = onProblemClick ? (
    <button
      key="problem"
      type="button"
      ref={(node) => {
        problemRef.current = node;
      }}
      className={clsx(styles.tabProblem, styles.tabProblemInteractive)}
      onClick={onProblemClick}
    >
      {problemLabel}
    </button>
  ) : (
    <div
      key="problem"
      ref={(node) => {
        problemRef.current = node;
      }}
      className={styles.tabProblem}
    >
      {problemLabel}
    </div>
  );

  const solutionsTab = (
    <div
      key="solutions"
      ref={(node) => {
        solutionsRef.current = node;
      }}
      className={styles.tabSolutions}
    >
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

  return (
    <div className={clsx(styles.root, className)} {...rest}>
      <div className={styles.tabs}>
        {solutionsFirst ? [solutionsTab, problemTab] : [problemTab, solutionsTab]}
      </div>

      {showIconPanel && (
        <div className={styles.iconPanel}>
          <IconButton
            className={styles.iconInstruction}
            onClick={onInstructionClick}
            aria-label="Инструкция"
            icon={<InstructionIcon />}
          />
          <IconButton
            className={styles.iconOnline}
            onClick={onOnlineClick}
            aria-label="Онлайн"
            icon={<OnlineIcon />}
          />
          <IconButton
            className={styles.iconTips}
            onClick={onTipsClick}
            aria-label="Подсказки"
            icon={<TipsOnIcon />}
          />
        </div>
      )}
    </div>
  );
};
