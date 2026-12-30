import { tv } from '../tv';

import {
  paintSurfaceClassName,
  type SurfaceCorners,
  type SurfaceDisabledVariant,
  type SurfaceRadius,
  type SurfaceSize,
  type SurfaceVariant,
} from './surface.styles';
import type { IconColor } from '../../icons/color';

export type { SurfaceRadius };

export const plate = tv({
  base: 'box-border inline-flex shrink-0 items-center justify-center px-1 font-medium leading-none',
  variants: {
    size: {
      lg: 'h-8 min-w-8 text-18',
      md: 'h-4 min-w-4 text-15',
      sm: 'h-4 min-w-4 text-15',
      xs: 'h-4 min-w-4 text-12',
    },
    radius: {
      small: 'rounded-small',
      base: 'rounded-base',
      large: 'rounded-large',
      circle: '',
    },
    paint: {
      filled: 'bg-general-white text-general-black',
      outline: 'bg-general-yellow text-inherit',
      disabledFilled:
        'bg-general-white text-general-black group-disabled:text-general-grey group-aria-disabled:text-general-grey',
      disabledOutline:
        'bg-general-yellow text-inherit group-disabled:bg-general-grey group-disabled:text-general-white group-aria-disabled:bg-general-grey group-aria-disabled:text-general-white',
    },
  },
  compoundVariants: [
    { radius: 'circle', size: 'lg', class: 'rounded-large' },
    { radius: 'circle', size: 'md', class: 'rounded-base' },
    { radius: 'circle', size: 'sm', class: 'rounded-base' },
    { radius: 'circle', size: 'xs', class: 'rounded-small' },
  ],
});

export const glyph = tv({
  base: 'inline-flex shrink-0',
  variants: {
    size: {
      lg: 'text-[69.5px]',
      md: 'text-[29.5px]',
      sm: 'text-[20px]',
      xs: 'text-[17.5px]',
    },
    rotated: {
      true: '[transform:rotate(180deg)]',
      false: '',
    },
    animate: {
      true: 'transition-transform duration-200 ease-in-out',
      false: '',
    },
  },
});

export const iconSurface = tv({
  base: 'inline-flex items-center justify-center leading-none',
  variants: {
    size: {
      lg: 'size-16 min-w-16 min-h-16 p-[5.25px]',
      md: 'size-8 min-w-8 min-h-8 p-[5.25px]',
      sm: 'size-6 min-w-6 min-h-6 p-1',
      xs: 'size-4 min-w-4 min-h-4 p-[1.25px]',
    },
    count: {
      true: 'group w-auto min-w-0',
      false: '',
    },
    sized: {
      true: '',
      false: '',
    },
    radius: {
      small: '',
      base: '',
      large: '',
      circle: '',
    },
  },
  compoundVariants: [
    {
      count: true,
      size: 'lg',
      class: 'h-16 min-h-16 gap-2 p-2',
    },
    {
      count: true,
      size: 'md',
      class: 'h-8 min-h-8 gap-2 p-2',
    },
    {
      count: true,
      size: 'sm',
      class: 'h-6 min-h-6 gap-1 p-1',
    },
    {
      count: true,
      size: 'xs',
      class: 'h-4 min-h-4 gap-1 py-0 pr-1 pl-0',
    },
    {
      count: true,
      radius: 'circle',
      class: 'rounded-full',
    },
  ],
});

export function countPaint({
  variant,
  disabled = false,
  disabledVariant,
}: {
  variant: SurfaceVariant;
  disabled?: boolean;
  disabledVariant?: SurfaceDisabledVariant;
}) {
  if (!disabled) return variant;
  const look = disabledVariant ?? variant;
  if (look === 'outline' || (look === 'muted' && variant === 'outline')) return 'disabledOutline';
  return 'disabledFilled';
}

export function iconSurfaceClassName({
  size = 'md',
  variant = 'filled',
  color = 'main',
  radius,
  stroke = false,
  secondaryColor,
  disabledVariant,
  className,
  disabledClass = false,
  corners = 'icon',
  sized = true,
  count = false,
}: {
  size?: SurfaceSize;
  variant?: SurfaceVariant;
  color?: IconColor;
  radius?: SurfaceRadius;
  stroke?: boolean;
  secondaryColor?: IconColor;
  disabledVariant?: SurfaceDisabledVariant;
  className?: string;
  disabledClass?: boolean;
  corners?: SurfaceCorners;
  sized?: boolean;
  count?: boolean;
}) {
  const resolvedRadius = radius ?? (corners === 'label' ? 'base' : 'circle');

  return iconSurface({
    ...(sized ? { size } : {}),
    count,
    sized,
    radius: resolvedRadius,
    className: paintSurfaceClassName({
      variant,
      color,
      radius: resolvedRadius,
      stroke,
      secondaryColor,
      disabledVariant,
      className,
      disabledClass,
      corners,
    }),
  });
}
