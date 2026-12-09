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
export type ControlPanelIconTone = 'default' | 'inactive';

const glyphByIcon: Record<ControlPanelIconName, ComponentType<IconComponentProps>> = {
  tipsOn: Icon.TipsOn,
  tipsOff: Icon.TipsOff,
  online: Icon.Online,
  offline: Icon.Offline,
  instruction: Icon.Instruction,
};

const toneClass: Record<ControlPanelIconTone, string> = {
  default: styles.toneDefault,
  inactive: styles.toneInactive,
};

export interface ControlPanelIconProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  icon: ControlPanelIconName;
  tone?: ControlPanelIconTone;
}

export const ControlPanelIcon = forwardRef<HTMLButtonElement, ControlPanelIconProps>(
  function ControlPanelIcon(
    { icon, tone = 'default', className, 'aria-label': ariaLabel, ...rest },
    ref,
  ) {
    const Glyph = glyphByIcon[icon];

    return (
      <BaseIconButton
        ref={ref}
        className={clsx(styles.root, styles.stateBase, toneClass[tone], className)}
        aria-label={ariaLabel ?? icon}
        glyphClassName={styles.glyph}
        glyph={<Glyph size={20} variant="line" />}
        {...rest}
      />
    );
  },
);
