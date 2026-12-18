import { Button as ButtonPrimitive } from '@base-ui/react/button';
import type { ButtonHTMLAttributes, ElementType, ReactNode } from 'react';
import { forwardRef } from 'react';
import { tv } from '../../styles/tv';

import type { IconColor } from '../../icons/color';
import { buttonPress, buttonReset } from '../../styles/button';

import { iconPaintStyle, iconSurfaceClassName } from './iconSurface';

export type { IconColor };

export type IconButtonSize = 'lg' | 'md' | 'sm' | 'xs';
export type IconButtonVariant = 'filled' | 'outline';
export type IconButtonShape = 'circle' | 'square';
export type IconButtonSecondaryColor = IconColor;
export type IconButtonDisabledVariant = 'filled' | 'outline' | 'muted';

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  size?: IconButtonSize;
  variant?: IconButtonVariant;
  color?: IconColor;
  shape?: IconButtonShape;
  stroke?: boolean;
  rotated?: boolean;
  secondaryColor?: IconButtonSecondaryColor;
  disabledVariant?: IconButtonDisabledVariant;
  icon: ReactNode;
  component?: ElementType;
  href?: string;
  to?: string;
}

const iconButton = tv({
  extend: buttonReset,
  base: [buttonPress(), 'border-none no-underline text-inherit disabled:cursor-not-allowed disabled:shadow-none'],
});

const glyph = tv({
  base: 'inline-flex transition-transform duration-200 ease-in-out',
  variants: {
    rotated: { true: '[transform:rotate(180deg)]', false: '' },
  },
});

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  {
    size = 'md',
    variant = 'filled',
    color = 'main',
    shape = 'circle',
    stroke = false,
    rotated = false,
    secondaryColor,
    disabledVariant,
    icon,
    className,
    component: Component,
    type = 'button',
    style,
    ...rest
  },
  ref,
) {
  const classes = iconButton({
    className: iconSurfaceClassName({
      size,
      variant,
      color,
      shape,
      stroke,
      secondaryColor,
      disabledVariant,
      className,
      disabledClass: true,
    }),
  });

  const paint = { ...iconPaintStyle(color, secondaryColor), ...style };

  if (Component != null) {
    return (
      <Component ref={ref} className={classes} style={paint} {...rest}>
        <span className={glyph({ rotated })}>{icon}</span>
      </Component>
    );
  }

  return (
    <ButtonPrimitive ref={ref} type={type} className={classes} style={paint} {...rest}>
      <span className={glyph({ rotated })}>{icon}</span>
    </ButtonPrimitive>
  );
});
