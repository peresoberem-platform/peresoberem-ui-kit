import type { HTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';

import type { IconColor } from '../../icons/color';
import { textButton } from '../../styles/button';
import { iconPaintStyle, iconSurfaceClassName, type SurfaceRadius } from '../../styles/iconSurface';
import { tv } from '../../styles/tv';

import type {
  ButtonIconPosition,
  ButtonSecondaryColor,
  ButtonSize,
  ButtonVariant,
  ButtonWeight,
} from '../Inputs/Button';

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

export interface BadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  variant?: ButtonVariant;
  color?: IconColor;
  radius?: SurfaceRadius;
  stroke?: boolean;
  secondaryColor?: ButtonSecondaryColor;
  size?: ButtonSize;
  icon?: ReactNode;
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
    icon,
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
  const iconNode = icon != null ? <span className={iconSlot({ size, iconPosition })}>{icon}</span> : null;

  return (
    <span
      ref={ref}
      {...rest}
      style={{ ...iconPaintStyle(color, secondaryColor), ...style }}
      className={textButton({
        size,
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
          className: ['cursor-default min-w-0 hover:shadow-none', className].filter(Boolean).join(' '),
          corners: 'label',
          sized: false,
        }),
      })}
    >
      {iconPosition === 'end' ? null : iconNode}
      {children}
      {iconPosition === 'end' ? iconNode : null}
    </span>
  );
});
