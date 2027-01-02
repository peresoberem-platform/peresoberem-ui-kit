import type { IconColor } from '../../icons/color';
import { tv } from '../tv';

import {
  paintSurfaceClassName,
  type SurfaceDisabledVariant,
  type SurfaceRadius,
  type SurfaceVariant,
} from './surface.styles';

export type SurfaceWidth = number | 'auto' | 'square' | 'full';
export type LabelSize = 'xl' | 'lg' | 'md' | 'sm' | 'xs';
export type LabelIconPosition = 'start' | 'end';
export type LabelWeight = 'light' | 'normal' | 'medium' | 'large';

export const labelSurface = tv({
  base: 'box-border h-(--label-height) inline-flex items-center justify-center gap-1 px-4 font-sans leading-none whitespace-nowrap',
  variants: {
    size: {
      xl: '[--label-height:--spacing(8)] text-18',
      lg: '[--label-height:--spacing(6)] text-18',
      md: '[--label-height:--spacing(6)] text-15',
      sm: '[--label-height:25px] text-15',
      xs: '[--label-height:--spacing(4)] text-15',
    },
    leadingIcon: {
      true: 'pl-0',
      false: '',
    },
    trailingIcon: {
      true: 'pr-0',
      false: '',
    },
    width: {
      auto: 'w-fit',
      square: 'w-(--label-height) min-w-0 shrink-0 px-0',
      full: 'w-full',
      pixels: 'min-w-0 shrink-0',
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
  compoundVariants: [
    { width: ['auto', 'full', 'pixels'], leadingIcon: true, class: 'justify-start' },
    { width: ['auto', 'full', 'pixels'], trailingIcon: true, class: 'justify-end' },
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
    iconStroke: {
      true: 'rounded-full shadow-[inset_0_0_0_var(--border-width)_currentColor]',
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

export function labelSurfaceClassName({
  size = 'md',
  width = 'auto',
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
  width?: SurfaceWidth;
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
    width: typeof width === 'number' ? 'pixels' : width,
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
