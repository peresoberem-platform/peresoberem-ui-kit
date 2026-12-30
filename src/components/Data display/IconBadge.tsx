import type { HTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';

import type { IconColor } from '../../icons/color';

import type {
  IconButtonSecondaryColor,
  IconButtonSize,
  IconButtonVariant,
} from '../Inputs/IconButton';
import { paintStyle, type SurfaceRadius } from '../../styles/surfaces/surface.styles';
import { iconSurfaceClassName } from '../../styles/surfaces/iconSurface.styles';
import { IconSurfaceContent, type IconSize } from '../../surfaces/IconSurfaceContent';

export interface IconBadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  size?: IconButtonSize;
  iconSize?: IconSize;
  variant?: IconButtonVariant;
  color?: IconColor;
  radius?: SurfaceRadius;
  stroke?: boolean;
  rotated?: boolean;
  secondaryColor?: IconButtonSecondaryColor;
  icon: ReactNode;
  count?: number;
}

export const IconBadge = forwardRef<HTMLSpanElement, IconBadgeProps>(function IconBadge(
  {
    size = 'md',
    variant = 'filled',
    color = 'main',
    radius,
    stroke = false,
    rotated = false,
    secondaryColor,
    icon,
    iconSize,
    count,
    className,
    style,
    ...rest
  },
  ref,
) {
  return (
    <span
      ref={ref}
      {...rest}
      style={{ ...paintStyle(color, secondaryColor), ...style }}
      className={iconSurfaceClassName({
        size,
        variant,
        color,
        radius,
        stroke,
        secondaryColor,
        className,
        count: count != null,
      })}
    >
      <IconSurfaceContent
        icon={icon}
        iconSize={iconSize}
        count={count}
        size={size}
        radius={radius}
        variant={variant}
        rotated={rotated}
      />
    </span>
  );
});
