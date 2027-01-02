import { Button as ButtonPrimitive } from '@base-ui/react/button';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';

import type { SurfaceWidth } from '../../styles/surfaces/labelSurface.styles';
import type { IconColor } from '../../icons/color';
import { buttonSurfaceClassName } from '../../styles/surfaces/buttonSurface.styles';
import { LabelSurfaceContent } from '../../surfaces/LabelSurfaceContent';
import { paintStyle, type SurfaceRadius } from '../../styles/surfaces/surface.styles';

import type {
  IconButtonDisabledVariant,
  IconButtonSecondaryColor,
  IconButtonVariant,
} from './IconButton';

export type ButtonVariant = IconButtonVariant;
export type ButtonSize = 'xl' | 'lg' | 'md' | 'sm' | 'xs';
export type ButtonSecondaryColor = IconButtonSecondaryColor;
export type ButtonDisabledVariant = IconButtonDisabledVariant;
export type ButtonIconPosition = 'start' | 'end';
export type ButtonWeight = 'light' | 'normal' | 'medium' | 'large';

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  variant?: ButtonVariant;
  color?: IconColor;
  radius?: SurfaceRadius;
  stroke?: boolean;
  secondaryColor?: ButtonSecondaryColor;
  disabledVariant?: ButtonDisabledVariant;
  size?: ButtonSize;
  width?: SurfaceWidth;
  icon?: ReactNode;
  iconStroke?: boolean;
  iconPosition?: ButtonIconPosition;
  weight?: ButtonWeight;
  uppercase?: boolean;
  children: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'filled',
    color = 'main',
    radius,
    stroke = false,
    secondaryColor,
    disabledVariant,
    size = 'md',
    width = 'auto',
    icon,
    iconStroke,
    iconPosition = 'start',
    weight = 'normal',
    uppercase = false,
    children,
    className,
    type = 'button',
    style,
    ...rest
  },
  ref,
) {
  return (
    <ButtonPrimitive
      ref={ref}
      type={type}
      style={{ ...paintStyle(color, secondaryColor), ...(typeof width === 'number' && { width }), ...style }}
      className={buttonSurfaceClassName({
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
        disabledVariant,
        disabledClass: true,
        className: [stroke ? '' : 'disabled:border-0', className].filter(Boolean).join(' '),
      })}
      {...rest}
    >
      <LabelSurfaceContent icon={icon} iconStroke={iconStroke} iconPosition={iconPosition} size={size}>
        {children}
      </LabelSurfaceContent>
    </ButtonPrimitive>
  );
});
