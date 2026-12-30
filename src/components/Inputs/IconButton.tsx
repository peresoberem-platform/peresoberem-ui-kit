import { Button as ButtonPrimitive } from '@base-ui/react/button';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';
import { tv } from '../../styles/tv';

import type { IconColor } from '../../icons/color';
import { buttonPress, buttonReset } from '../../styles/buttonBase.styles';

import { paintStyle, type SurfaceRadius } from '../../styles/surfaces/surface.styles';
import { iconSurfaceClassName } from '../../styles/surfaces/iconSurface.styles';
import { IconSurfaceContent, type IconSize } from '../../surfaces/IconSurfaceContent';

export type { IconColor, SurfaceRadius };

export type IconButtonSize = 'lg' | 'md' | 'sm' | 'xs';
export type IconButtonVariant = 'filled' | 'outline';
export type IconButtonSecondaryColor = IconColor;
export type IconButtonDisabledVariant = 'filled' | 'outline' | 'muted';

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  size?: IconButtonSize;
  iconSize?: IconSize;
  variant?: IconButtonVariant;
  color?: IconColor;
  radius?: SurfaceRadius;
  stroke?: boolean;
  rotated?: boolean;
  secondaryColor?: IconButtonSecondaryColor;
  disabledVariant?: IconButtonDisabledVariant;
  icon: ReactNode;
  count?: number;
}

const iconButton = tv({
  extend: buttonReset,
  base: [buttonPress(), 'border-none no-underline text-inherit disabled:cursor-not-allowed disabled:shadow-none'],
});

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  {
    size = 'md',
    variant = 'filled',
    color = 'main',
    radius,
    stroke = false,
    rotated = false,
    secondaryColor,
    disabledVariant,
    icon,
    iconSize,
    count,
    className,
    type = 'button',
    style,
    disabled,
    ...rest
  },
  ref,
) {
  const classes = iconButton({
    className: iconSurfaceClassName({
      size,
      variant,
      color,
      radius,
      stroke,
      secondaryColor,
      disabledVariant,
      className,
      disabledClass: true,
      count: count != null,
    }),
  });

  const paint = { ...paintStyle(color, secondaryColor), ...style };

  return (
    <ButtonPrimitive ref={ref} type={type} className={classes} style={paint} disabled={disabled} {...rest}>
      <IconSurfaceContent
        icon={icon}
        iconSize={iconSize}
        count={count}
        size={size}
        radius={radius}
        variant={variant}
        disabled={disabled}
        disabledVariant={disabledVariant}
        rotated={rotated}
      />
    </ButtonPrimitive>
  );
});
