import type { HTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';

import type { SurfaceWidth } from '../../styles/surfaces/labelSurface.styles';
import type { IconColor } from '../../icons/color';
import { labelSurfaceClassName } from '../../styles/surfaces/labelSurface.styles';
import { LabelSurfaceContent } from '../../surfaces/LabelSurfaceContent';
import { paintStyle, type SurfaceRadius } from '../../styles/surfaces/surface.styles';

import type {
  ButtonIconPosition,
  ButtonSecondaryColor,
  ButtonSize,
  ButtonVariant,
  ButtonWeight,
} from '../Inputs/Button';

export interface BadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  variant?: ButtonVariant;
  color?: IconColor;
  radius?: SurfaceRadius;
  stroke?: boolean;
  secondaryColor?: ButtonSecondaryColor;
  size?: ButtonSize;
  width?: SurfaceWidth;
  icon?: ReactNode;
  iconStroke?: boolean;
  iconPosition?: ButtonIconPosition;
  weight?: ButtonWeight;
  uppercase?: boolean;
  children: ReactNode;
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  {
    variant = 'filled',
    color = 'main',
    radius,
    stroke = false,
    secondaryColor,
    size = 'md',
    width = 'auto',
    icon,
    iconStroke,
    iconPosition = 'start',
    weight = 'normal',
    uppercase = false,
    children,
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
      style={{ ...paintStyle(color, secondaryColor), ...(typeof width === 'number' && { width }), ...style }}
      className={labelSurfaceClassName({
        size,
        width,
        weight,
        uppercase,
        leadingIcon: icon != null && iconPosition === 'start',
        trailingIcon: icon != null && iconPosition === 'end',
        variant,
        color,
        radius,
        stroke,
        secondaryColor,
        className: ['cursor-default min-w-0', className].filter(Boolean).join(' '),
      })}
    >
      <LabelSurfaceContent icon={icon} iconStroke={iconStroke} iconPosition={iconPosition} size={size}>
        {children}
      </LabelSurfaceContent>
    </span>
  );
});
