import { clsx } from 'clsx';
import type { ButtonHTMLAttributes } from 'react';
import { forwardRef } from 'react';

import { Icon } from '../../icons';

import { BaseIconButton } from './BaseIconButton';

import styles from './ChevronCircleButton.module.scss';

export type ChevronCircleDirection = 'up' | 'right' | 'down' | 'left';

export type ChevronCircleTone = 'emerald' | 'white';

const directionClass: Record<ChevronCircleDirection, string> = {
  up: styles.up,
  right: styles.right,
  down: styles.down,
  left: styles.left,
};

const toneClass: Record<ChevronCircleTone, string> = {
  emerald: styles.toneEmerald,
  white: styles.toneWhite,
};

const ARIA_LABEL: Record<ChevronCircleDirection, string> = {
  up: 'Вверх',
  right: 'Вперёд',
  down: 'Вниз',
  left: 'Назад',
};

export interface ChevronCircleButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  direction?: ChevronCircleDirection;
  tone?: ChevronCircleTone;
}

export const ChevronCircleButton = forwardRef<HTMLButtonElement, ChevronCircleButtonProps>(
  function ChevronCircleButton(
    { direction = 'up', tone = 'emerald', className, 'aria-label': ariaLabel, ...rest },
    ref,
  ) {
    return (
      <BaseIconButton
        ref={ref}
        className={clsx(styles.root, toneClass[tone], className)}
        aria-label={ariaLabel ?? ARIA_LABEL[direction]}
        glyphClassName={directionClass[direction]}
        glyph={<Icon.ChevronUp size={[50, 30]} variant="full" />}
        {...rest}
      />
    );
  },
);
