import { clsx } from 'clsx';
import type { ComponentType } from 'react';

import { Icon, type IconComponentProps } from '../../icons';

import styles from './ControlPanelIcon.module.scss';

export type ControlPanelIconName =
  | 'tipsOn'
  | 'tipsOff'
  | 'online'
  | 'offline'
  | 'instruction';
export type ControlPanelIconVariant = 'base' | 'inactive';
export type ControlPanelIconTone = 'default' | 'inactive';

const glyphByIcon: Record<ControlPanelIconName, ComponentType<IconComponentProps>> = {
  tipsOn: Icon.TipsOn,
  tipsOff: Icon.TipsOff,
  online: Icon.Online,
  offline: Icon.Offline,
  instruction: Icon.Instruction,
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
  const Glyph = glyphByIcon[icon];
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
        <Glyph size={20} variant="line" aria-hidden />
      </span>
    </button>
  );
};
