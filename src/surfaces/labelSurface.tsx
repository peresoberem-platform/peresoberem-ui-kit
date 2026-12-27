import type { ReactNode } from 'react';

import type { IconColor } from '../icons/color';
import { tv } from '../styles/tv';

import {
  paintSurfaceClassName,
  type SurfaceDisabledVariant,
  type SurfaceRadius,
  type SurfaceVariant,
} from './paint';

export type LabelSize = 'xl' | 'lg' | 'md' | 'sm' | 'xs';
export type LabelIconPosition = 'start' | 'end';
export type LabelWeight = 'light' | 'normal' | 'medium' | 'large';

export const labelSurface = tv({
  base: 'box-border inline-flex items-center justify-center gap-1 px-4 font-sans leading-none whitespace-nowrap',
  variants: {
    size: {
      xl: 'h-8 text-18',
      lg: 'h-6 text-18',
      md: 'h-6 text-15',
      sm: 'h-[25px] text-15',
      xs: 'h-4 text-15',
    },
    leadingIcon: {
      true: 'pl-0',
      false: '',
    },
    trailingIcon: {
      true: 'pr-0',
      false: '',
    },
    square: { true: 'min-w-0 shrink-0 px-0' },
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
  compoundVariants: [
    { size: ['lg', 'md'], square: true, class: 'w-6' },
    { size: 'xl', square: true, class: 'w-8' },
    { size: 'xs', square: true, class: 'w-4' },
    { size: 'sm', square: true, class: 'w-[25px]' },
  ],
  defaultVariants: {
    size: 'md',
    leadingIcon: false,
    trailingIcon: false,
    weight: 'normal',
    uppercase: false,
  },
});

export const labelIconSlot = tv({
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

export function LabelSurfaceContent({
  icon,
  iconPosition = 'start',
  size = 'md',
  children,
}: {
  icon?: ReactNode;
  iconPosition?: LabelIconPosition;
  size?: LabelSize;
  children: ReactNode;
}) {
  const iconNode =
    icon != null ? <span className={labelIconSlot({ size, iconPosition })}>{icon}</span> : null;

  return (
    <>
      {iconPosition === 'end' ? null : iconNode}
      {children}
      {iconPosition === 'end' ? iconNode : null}
    </>
  );
}

export function labelSurfaceClassName({
  size = 'md',
  square = false,
  variant = 'filled',
  color = 'main',
  radius,
  stroke = false,
  secondaryColor,
  disabledVariant,
  className,
  disabledClass = false,
  weight = 'normal',
  uppercase = false,
  leadingIcon = false,
  trailingIcon = false,
}: {
  size?: LabelSize;
  square?: boolean;
  variant?: SurfaceVariant;
  color?: IconColor;
  radius?: SurfaceRadius;
  stroke?: boolean;
  secondaryColor?: IconColor;
  disabledVariant?: SurfaceDisabledVariant;
  className?: string;
  disabledClass?: boolean;
  weight?: LabelWeight;
  uppercase?: boolean;
  leadingIcon?: boolean;
  trailingIcon?: boolean;
}) {
  return labelSurface({
    size,
    square,
    weight,
    uppercase,
    leadingIcon,
    trailingIcon,
    className: paintSurfaceClassName({
      variant,
      color,
      radius,
      stroke,
      secondaryColor,
      disabledVariant,
      className,
      disabledClass,
      corners: 'label',
    }),
  });
}
