import type { HTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';
import { tv } from '../../styles/tv';

import type { IconColor } from '../../icons/color';

import type {
  IconButtonSecondaryColor,
  IconButtonSize,
  IconButtonVariant,
} from '../Inputs/IconButton';
import { IconSurfaceContent } from '../../styles/iconCount';
import { iconPaintStyle, iconSurfaceClassName, type SurfaceRadius } from '../../styles/iconSurface';

const glyph = tv({
  base: 'inline-flex transition-transform duration-200 ease-in-out',
  variants: {
    rotated: { true: '[transform:rotate(180deg)]', false: '' },
  },
});

export interface IconBadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  size?: IconButtonSize;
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
      style={{ ...iconPaintStyle(color, secondaryColor), ...style }}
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
        count={count}
        size={size}
        radius={radius}
        variant={variant}
        glyphClassName={glyph({ rotated })}
      />
    </span>
  );
});
