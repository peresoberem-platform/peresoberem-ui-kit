import { clsx } from 'clsx';
import type { ButtonHTMLAttributes, ComponentType } from 'react';
import { forwardRef } from 'react';

import type { GlyphProps } from '../../icons';
import InstructionIcon from '../../icons/Instruction';
import OfflineIcon from '../../icons/Offline';
import OnlineIcon from '../../icons/Online';
import TipsOffIcon from '../../icons/TipsOff';
import TipsOnIcon from '../../icons/TipsOn';

import { BaseIconButton } from './BaseIconButton';

import styles from './ControlPanelIcon.module.scss';

export type ControlPanelIconName =
  | 'tipsOn'
  | 'tipsOff'
  | 'online'
  | 'offline'
  | 'instruction';
export type ControlPanelIconTone = 'default' | 'inactive';

const glyphByIcon: Record<ControlPanelIconName, ComponentType<GlyphProps>> = {
  tipsOn: TipsOnIcon,
  tipsOff: TipsOffIcon,
  online: OnlineIcon,
  offline: OfflineIcon,
  instruction: InstructionIcon,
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
        glyph={<Glyph />}
        {...rest}
      />
    );
  },
);
