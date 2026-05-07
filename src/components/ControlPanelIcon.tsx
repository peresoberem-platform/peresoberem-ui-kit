import type { ComponentType } from 'react';

import type { IconProps } from '../icons';
import {
  IconInstruction20PxLine,
  IconOffline20PxLine,
  IconOnline20PxLine,
  IconTipsOff20PxLine,
  IconTipsOn20PxLine,
} from '../icons';

import styles from './ControlPanelIcon.module.css';

export type ControlPanelIconName = 'tipsOn' | 'tipsOff' | 'online' | 'offline' | 'instruction';
export type ControlPanelIconState = 'base' | 'touched' | 'disactive';
export type ControlPanelIconTone = 'default' | 'inactive';

const iconComponent: Record<ControlPanelIconName, ComponentType<IconProps>> = {
  tipsOn: IconTipsOn20PxLine,
  tipsOff: IconTipsOff20PxLine,
  online: IconOnline20PxLine,
  offline: IconOffline20PxLine,
  instruction: IconInstruction20PxLine,
};

const stateClass: Record<ControlPanelIconState, string> = {
  base: styles.stateBase,
  touched: styles.stateTouched,
  disactive: styles.stateDisactive,
};

const toneClass: Record<ControlPanelIconTone, string> = {
  default: styles.toneDefault,
  inactive: styles.toneInactive,
};

export interface ControlPanelIconProps {
  name: ControlPanelIconName;
  state?: ControlPanelIconState;
  tone?: ControlPanelIconTone;
  className?: string;
  onClick?: () => void;
}

export const ControlPanelIcon = ({
  name,
  state = 'base',
  tone = 'default',
  className,
  onClick,
}: ControlPanelIconProps) => {
  const Icon = iconComponent[name];
  const resolvedTone = state === 'disactive' ? 'inactive' : tone;
  const isDisabled = state === 'disactive';

  return (
    <button
      type="button"
      className={[styles.root, stateClass[state], toneClass[resolvedTone], className].filter(Boolean).join(' ')}
      disabled={isDisabled}
      aria-label={name}
      onClick={onClick}
    >
      <span className={styles.glyph}>
        <Icon width={20} height={20} aria-hidden />
      </span>
    </button>
  );
};
