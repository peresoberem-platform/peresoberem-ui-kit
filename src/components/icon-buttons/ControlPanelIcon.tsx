import { clsx } from 'clsx';
import type { ButtonHTMLAttributes, ComponentType } from 'react';
import { forwardRef } from 'react';

import { Icon, type IconComponentProps } from '../../icons';

import { BaseIconButton } from './BaseIconButton';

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

export interface ControlPanelIconProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  icon: ControlPanelIconName;
  variant?: ControlPanelIconVariant;
  tone?: ControlPanelIconTone;
}

export const ControlPanelIcon = forwardRef<HTMLButtonElement, ControlPanelIconProps>(
  function ControlPanelIcon(
    { icon, variant = 'base', tone = 'default', className, disabled, 'aria-label': ariaLabel, ...rest },
    ref,
  ) {
    const Glyph = glyphByIcon[icon];
    const resolvedTone = variant === 'inactive' ? 'inactive' : tone;

    return (
      <BaseIconButton
        ref={ref}
        className={clsx(styles.root, variantClass[variant], toneClass[resolvedTone], className)}
        disabled={disabled ?? variant === 'inactive'}
        aria-label={ariaLabel ?? icon}
        glyphClassName={styles.glyph}
        glyph={<Glyph size={20} variant="line" />}
        {...rest}
      />
    );
  },
);
