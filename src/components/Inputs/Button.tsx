import { Button as ButtonPrimitive } from '@base-ui/react/button';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';

import type { IconColor } from '../../icons/color';
import { textButton } from '../../styles/button';
import { tv } from '../../styles/tv';

import { iconPaintStyle, iconSurfaceClassName, type SurfaceRadius } from '../../styles/iconSurface';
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
  fullWidth?: boolean;
  fixedSize?: boolean;
  icon?: ReactNode;
  iconPosition?: ButtonIconPosition;
  weight?: ButtonWeight;
  uppercase?: boolean;
  children: ReactNode;
}

const iconSlot = tv({
  base: 'inline-flex shrink-0 items-center justify-center',
  variants: {
    size: {
      xl: 'size-8 text-[40px]',
      lg: 'size-4 text-[20px]',
      md: 'size-4 text-[20px]',
      sm: 'size-4 text-[20px]',
      xs: 'size-4 text-[20px]',
    },
    iconPosition: {
      start: '',
      end: '',
    },
  },
  compoundVariants: [
    { size: 'lg', iconPosition: 'start', class: 'ml-[5px]' },
    { size: 'md', iconPosition: 'start', class: 'ml-[5px]' },
    { size: 'sm', iconPosition: 'start', class: 'ml-[5px]' },
    { size: 'lg', iconPosition: 'end', class: 'mr-[5px]' },
    { size: 'md', iconPosition: 'end', class: 'mr-[5px]' },
    { size: 'sm', iconPosition: 'end', class: 'mr-[5px]' },
  ],
});

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'filled',
    color = 'main',
    radius,
    stroke = false,
    secondaryColor,
    disabledVariant,
    size = 'md',
    fullWidth = false,
    fixedSize = false,
    icon,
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
  const iconNode = icon != null ? <span className={iconSlot({ size, iconPosition })}>{icon}</span> : null;

  return (
    <ButtonPrimitive
      ref={ref}
      type={type}
      style={{ ...iconPaintStyle(color, secondaryColor), ...style }}
      className={textButton({
        size,
        fixedSize,
        fullWidth,
        weight,
        uppercase,
        leadingIcon: icon != null && iconPosition === 'start',
        trailingIcon: icon != null && iconPosition === 'end',
        className: iconSurfaceClassName({
          variant,
          color,
          radius,
          stroke,
          secondaryColor,
          disabledVariant,
          disabledClass: true,
          className: [stroke ? '' : 'disabled:border-0', className].filter(Boolean).join(' '),
          corners: 'label',
          sized: false,
        }),
      })}
      {...rest}
    >
      {iconPosition === 'end' ? null : iconNode}
      {children}
      {iconPosition === 'end' ? iconNode : null}
    </ButtonPrimitive>
  );
});
