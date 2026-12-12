import { clsx } from 'clsx';
import type { HTMLAttributes, ReactNode } from 'react';

import styles from './UserBox.module.scss';

export type UserBoxSize = 'md' | 'sm';
export type UserBoxLayout = 'stacked' | 'inline';

export interface UserBoxProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  avatar?: ReactNode;
  icon?: ReactNode;
  name?: ReactNode;
  karma?: ReactNode;
  dateTime?: ReactNode;
  size?: UserBoxSize;
  layout?: UserBoxLayout;
}

const Dot = () => (
  <svg className={styles.mark} width="5" height="5" viewBox="0 0 5 5" aria-hidden>
    <circle cx="2.5" cy="2.5" r="2.5" fill="currentColor" />
  </svg>
);

export const UserBox = ({
  avatar,
  icon,
  name,
  karma,
  dateTime,
  size = 'md',
  layout = 'stacked',
  className,
  ...rest
}: UserBoxProps) => {
  const showKarma = size !== 'sm' && karma != null;
  const showDate = size !== 'sm' && dateTime != null;
  const hasTextBeforeDate = name != null || showKarma;

  return (
    <div className={clsx(styles.root, size === 'sm' && styles.sizeSm, layout === 'inline' && styles.layoutInline, className)} {...rest}>
      {avatar != null && <span className={styles.slot}>{avatar}</span>}
      <div className={styles.body}>
        <div className={styles.line}>
          <span className={styles.texts}>
            {name != null && <span className={styles.name}>{name}</span>}
            {showKarma && name != null && <Dot />}
            {showKarma && <span className={styles.karma}>{karma}</span>}
            {layout === 'inline' && showDate && (
              <span className={styles.inlineDate}>
                {hasTextBeforeDate && <Dot />}
                {dateTime}
              </span>
            )}
          </span>
          {icon != null && <span className={clsx(styles.slot, styles.icon)}>{icon}</span>}
        </div>
        {showDate && <div className={styles.dateBelow}>{dateTime}</div>}
      </div>
    </div>
  );
};
