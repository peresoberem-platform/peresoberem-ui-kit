import type { HTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';

import type { IconColor } from '../../icons/color';
import { iconPaintStyle, iconSurfaceClassName, type SurfaceRadius } from '../../styles/iconSurface';
import { tv } from '../../styles/tv';

import type {
  ButtonIconPosition,
  ButtonSecondaryColor,
  ButtonSize,
  ButtonVariant,
  ButtonWeight,
} from '../Inputs/Button';

const counterBadge = tv({
  base: [
    'box-border inline-flex items-center justify-center m-0',
    'border-[1.5px] border-transparent font-sans leading-none whitespace-nowrap',
    'cursor-default min-w-0',
  ],
  variants: {
    size: {
      xl: 'h-8 gap-2 px-2 text-24',
      lg: 'h-[30px] gap-2 px-2 text-24',
      md: 'h-[30px] gap-1 px-2 text-18',
      sm: 'h-[30px] gap-1 px-1 text-15',
      xs: 'h-4 gap-1 px-1 text-15',
    },
    weight: {
      light: 'font-light',
      normal: 'font-normal',
      medium: 'font-medium',
      large: 'font-large',
    },
    uppercase: {
      true: 'uppercase',
      false: 'normal-case',
    },
  },
  defaultVariants: {
    size: 'md',
    weight: 'medium',
    uppercase: false,
  },
});

const iconSlot = tv({
  base: 'inline-flex size-4 shrink-0 items-center justify-center text-[20px]',
});

const valueInk = tv({
  base: '[text-box-trim:trim-both] [text-box-edge:cap_alphabetic]',
});

export interface CounterBadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  value: number;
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
}

export const CounterBadge = forwardRef<HTMLSpanElement, CounterBadgeProps>(function CounterBadge(
  {
    value,
    variant = 'filled',
    color = 'greyLight',
    radius,
    stroke = false,
    secondaryColor,
    size = 'md',
    icon,
    iconPosition = 'start',
    weight = 'medium',
    uppercase = false,
    className,
    style,
    ...rest
  },
  ref,
) {
  const iconNode = icon != null ? <span className={iconSlot()}>{icon}</span> : null;
  const resolvedRadius = radius ?? (size === 'sm' ? 'small' : 'base');

  return (
    <span
      ref={ref}
      {...rest}
      style={{ ...iconPaintStyle(color, secondaryColor), ...style }}
      className={counterBadge({
        size,
        weight,
        uppercase,
        className: iconSurfaceClassName({
          variant,
          color,
          radius: resolvedRadius,
          stroke,
          secondaryColor,
          className,
          corners: 'label',
          sized: false,
        }),
      })}
    >
      {iconPosition === 'end' ? null : iconNode}
      <span className={valueInk()}>{String(value)}</span>
      {iconPosition === 'end' ? iconNode : null}
    </span>
  );
});
