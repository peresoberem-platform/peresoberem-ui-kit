import type { HTMLAttributes, ReactNode } from 'react';
import { clsx } from 'clsx';
import { forwardRef } from 'react';

import styles from './Tooltip.module.scss';

export type TooltipArrow = 'top' | 'bottom' | 'none';

export const TOOLTIP_ARROWS: TooltipArrow[] = ['top', 'bottom', 'none'];

export type TooltipProps = {
  arrow?: TooltipArrow;
  className?: string;
  children?: ReactNode;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children'>;

export const Tooltip = forwardRef<HTMLDivElement, TooltipProps>(function Tooltip(
  { arrow = 'top', className, children, role = 'tooltip', ...rest },
  ref,
) {
  const arrowEl =
    arrow === 'none' ? null : (
      <span
        className={[styles.arrow, arrow === 'top' ? styles.arrowTop : styles.arrowBottom].join(' ')}
        aria-hidden
      />
    );

  return (
    <div ref={ref} className={clsx(styles.root, className)} role={role} {...rest}>
      {arrow === 'top' && arrowEl}
      <div className={styles.body}>
        <div className={styles.content}>{children}</div>
      </div>
      {arrow === 'bottom' && arrowEl}
    </div>
  );
});
