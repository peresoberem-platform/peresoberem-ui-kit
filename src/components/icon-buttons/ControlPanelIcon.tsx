import { clsx } from 'clsx';
import type { ComponentType } from 'react';

import type { IconProps } from '../../icons';
import {
  IconInstruction20PxLine,
  IconOffline20PxLine,
  IconOnline20PxLine,
  IconTipsOff20PxLine,
  IconTipsOn20PxLine,
} from '../../icons';

import styles from './ControlPanelIcon.module.scss';

export type ControlPanelIconName =
  | 'tipsOn'
  | 'tipsOff'
  | 'online'
  | 'offline'
  | 'instruction';
export type ControlPanelIconVariant = 'base' | 'inactive';
export type ControlPanelIconTone = 'default' | 'inactive';

const iconComponent: Record<ControlPanelIconName, ComponentType<IconProps>> = {
  tipsOn: IconTipsOn20PxLine,
  tipsOff: IconTipsOff20PxLine,
  online: IconOnline20PxLine,
  offline: IconOffline20PxLine,
  instruction: IconInstruction20PxLine,
};

const variantClass: Record<ControlPanelIconVariant, string> = {
  base: styles.stateBase,
  inactive: styles.stateInactive,
};

const toneClass: Record<ControlPanelIconTone, string> = {
  default: styles.toneDefault,
  inactive: styles.toneInactive,
};

export interface ControlPanelIconProps {
  icon: ControlPanelIconName;
  variant?: ControlPanelIconVariant;
  tone?: ControlPanelIconTone;
  className?: string;
  onClick?: () => void;
}

export const ControlPanelIcon = ({
  icon,
  variant = 'base',
  tone = 'default',
  className,
  onClick,
}: ControlPanelIconProps) => {
  const Icon = iconComponent[icon];
  const resolvedTone = variant === 'inactive' ? 'inactive' : tone;
  const isDisabled = variant === 'inactive';

  return (
    <button
      type="button"
      className={clsx(styles.root, variantClass[variant], toneClass[resolvedTone], className)}
      disabled={isDisabled}
      aria-label={icon}
      onClick={onClick}
    >
      <span className={styles.glyph}>
        <Icon width={20} height={20} aria-hidden />
      </span>
    </button>
  );
};
