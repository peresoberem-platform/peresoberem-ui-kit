import { clsx } from 'clsx';
import type { ComponentType } from 'react';

import type { IconProps } from '../../icons';
import { IconQue40PxLine, IconQue40PxStroke } from '../../icons';

import styles from './QueIcon.module.css';

export type QueIconType = 'line' | 'stroke';
export type QueIconState = 'base' | 'disactive';

const iconComponent: Record<QueIconType, ComponentType<IconProps>> = {
  line: IconQue40PxLine,
  stroke: IconQue40PxStroke,
};

const stateClass: Record<QueIconState, string> = {
  base: styles.stateBase,
  disactive: styles.stateDisactive,
};

export interface QueIconProps {
  type?: QueIconType;
  state?: QueIconState;
  className?: string;
  onClick?: () => void;
}

export const QueIcon = ({
  type = 'line',
  state = 'base',
  className,
  onClick,
}: QueIconProps) => {
  const Icon = iconComponent[type];
  const isDisabled = state === 'disactive';

  return (
    <button
      type="button"
      className={clsx(styles.root, stateClass[state], className)}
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
