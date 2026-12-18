import type { HTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';
import { tv } from '../../styles/tv';

import type { IconColor } from '../../icons/color';

import type {
  IconButtonSecondaryColor,
  IconButtonShape,
  IconButtonSize,
  IconButtonVariant,
} from '../Inputs/IconButton';
import { iconPaintStyle, iconSurfaceClassName } from '../../styles/iconSurface';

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
  shape?: IconButtonShape;
  stroke?: boolean;
  rotated?: boolean;
  secondaryColor?: IconButtonSecondaryColor;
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
    secondaryColor,
    icon,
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
        shape,
        stroke,
        secondaryColor,
        className,
      })}
    >
      <span className={glyph({ rotated })}>{icon}</span>
    </span>
  );
});
