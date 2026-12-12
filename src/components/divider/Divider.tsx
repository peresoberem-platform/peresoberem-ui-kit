import { clsx } from 'clsx';
import { forwardRef, type HTMLAttributes } from 'react';

import styles from './Divider.module.scss';

export type DividerOrientation = 'horizontal' | 'vertical';
export type DividerVariant = 'fullWidth' | 'inset' | 'middle' | (string & {});

export interface DividerProps extends Omit<HTMLAttributes<HTMLHRElement>, 'children'> {
  flexItem?: boolean;
  orientation?: DividerOrientation;
  variant?: DividerVariant;
}

export const Divider = forwardRef<HTMLHRElement, DividerProps>(function Divider(
  {
    flexItem = false,
    orientation = 'horizontal',
    variant = 'fullWidth',
    className,
    ...rest
  },
  ref,
) {
  const vertical = orientation === 'vertical';
  const inset = variant === 'inset' || variant === 'middle';
  const middle = variant === 'middle';

  return (
    <hr
      ref={ref}
      className={clsx(
        styles.root,
        vertical ? styles.vertical : styles.horizontal,
        flexItem && styles.flexItem,
        inset && styles.inset,
        middle && styles.middle,
        className,
      )}
      {...rest}
      aria-orientation={vertical ? 'vertical' : undefined}
    />
  );
});
