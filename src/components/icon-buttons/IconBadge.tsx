import { clsx } from 'clsx';
import type { HTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';

import type { IconColor } from '../../icons/color';

import type {
  IconButtonIconTone,
  IconButtonShape,
  IconButtonSize,
  IconButtonVariant,
} from './IconButton';
import { iconSurfaceClassName } from './iconSurface';
import styles from './IconButton.module.scss';

export interface IconBadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  size?: IconButtonSize;
  variant?: IconButtonVariant;
  color?: IconColor;
  shape?: IconButtonShape;
  stroke?: boolean;
  rotated?: boolean;
  iconTone?: IconButtonIconTone;
  icon: ReactNode;
}

export const IconBadge = forwardRef<HTMLSpanElement, IconBadgeProps>(function IconBadge(
  {
    size = 'md',
    variant = 'filled',
    color = 'main',
    shape = 'circle',
    stroke = false,
    rotated = false,
    iconTone,
    icon,
    className,
    ...rest
  },
  ref,
) {
  return (
    <span
      ref={ref}
      {...rest}
      className={iconSurfaceClassName({
        size,
        variant,
        color,
        shape,
        stroke,
        iconTone,
        className: clsx(styles.badge, className),
      })}
    >
      <span className={clsx(styles.icon, rotated && styles.rotated)}>{icon}</span>
    </span>
  );
});
