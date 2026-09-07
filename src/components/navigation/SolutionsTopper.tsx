import { useLayoutEffect, useRef, useState } from 'react';
import { clsx } from 'clsx';
import type { HTMLAttributes } from 'react';

import { ControlPanelIcon } from '../icon-buttons/ControlPanelIcon';

import styles from './SolutionsTopper.module.css';

const SWAP_DURATION_MS = 260;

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

  const problemRef = useRef<HTMLElement | null>(null);
  const solutionsRef = useRef<HTMLElement | null>(null);
  const offsets = useRef(new Map<HTMLElement, number>());
  const lastOrder = useRef(solutionsFirst);

  // FLIP: порядок вкладок меняется в разметке мгновенно, а разницу положений
  // отыгрываем трансформом. Нужен именно layout-эффект — иначе кадр со сменой
  // порядка успеет отрисоваться до старта анимации, и будет виден рывок.
  useLayoutEffect(() => {
    const nodes = [problemRef.current, solutionsRef.current].filter(
      (node): node is HTMLElement => node != null,
    );

    // offsetLeft, а не getBoundingClientRect: он не зависит от прокрутки,
    // иначе скролл страницы выглядел бы как смена порядка.
    const shifts = nodes.map((node) => {
      const previous = offsets.current.get(node);
      const current = node.offsetLeft;

      offsets.current.set(node, current);

      return { node, shift: previous === undefined ? 0 : previous - current };
    });

    const orderChanged = lastOrder.current !== solutionsFirst;

    lastOrder.current = solutionsFirst;

    // Двигаем только на смене порядка: переносы строк и подгрузку решений
    // анимировать не надо.
    if (!orderChanged) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    shifts.forEach(({ node, shift }) => {
      if (shift === 0) return;

      // shift < 0 — вкладка едет вправо, она и уходит под встречную.
      node.style.zIndex = shift > 0 ? '1' : '0';
      node.style.transition = 'none';
      node.style.transform = `translateX(${shift}px)`;
    });

    // Принудительный reflow, чтобы стартовое смещение применилось до того,
    // как включится переход.
    void nodes[0]?.offsetWidth;

    shifts.forEach(({ node, shift }) => {
      if (shift === 0) return;

      node.style.transition = `transform ${SWAP_DURATION_MS}ms ease`;
      node.style.transform = '';
    });
  });

  const isControlled = activeSolutionIdProp !== undefined;
  const activeSolutionId = isControlled ? activeSolutionIdProp : internalActiveId;

  const handleSelect = (solution: SolutionsTopperSolution, index: number) => {
    if (!isControlled) {
      setInternalActiveId(solution.id);
    }
    onSolutionChange?.(solution, index);
  };

  // key обязателен: без него React сопоставляет вкладки по позиции, при смене
  // порядка видит на месте кнопки div и пересоздаёт оба узла. Тогда FLIP теряет
  // прошлые координаты — они хранятся по самому DOM-узлу — и анимации нет.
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

  // Порядок меняем в разметке, а не через CSS order: иначе порядок обхода
  // с клавиатуры разошёлся бы с тем, что видно на экране.
  return (
    <div className={clsx(styles.root, className)} {...rest}>
      <div className={styles.tabs}>
        {solutionsFirst ? [solutionsTab, problemTab] : [problemTab, solutionsTab]}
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
