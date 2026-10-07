import { clsx } from 'clsx';
import type { ComponentType } from 'react';

import type { IconProps } from '../../icons';
import { IconQue40PxLine, IconQue40PxStroke } from '../../icons';

import styles from './QueIcon.module.scss';

export type QueIconStyle = 'line' | 'stroke';
export type QueIconVariant = 'base' | 'inactive';

const iconComponent: Record<QueIconStyle, ComponentType<IconProps>> = {
  line: IconQue40PxLine,
  stroke: IconQue40PxStroke,
};

const variantClass: Record<QueIconVariant, string> = {
  base: styles.stateBase,
  inactive: styles.stateInactive,
};

export interface QueIconProps {
  icon?: QueIconStyle;
  variant?: QueIconVariant;
  className?: string;
  onClick?: () => void;
}

export const QueIcon = ({
  icon = 'line',
  variant = 'base',
  className,
  onClick,
}: QueIconProps) => {
  const Icon = iconComponent[icon];
  const isDisabled = variant === 'inactive';

  return (
    <button
      type="button"
      className={clsx(styles.root, variantClass[variant], className)}
      disabled={isDisabled}
      aria-label="que"
      onClick={onClick}
    >
      <span className={styles.glyph}>
        <Icon width={40} height={40} aria-hidden />
      </span>
    </button>
  );
};
