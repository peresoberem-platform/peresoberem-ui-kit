import type { CSSProperties } from 'react';

import type { IconColor } from '../icons/color';
import { tv } from '../styles/tv';

export type SurfaceRadius = 'small' | 'base' | 'large' | 'circle';
export type SurfaceVariant = 'filled' | 'outline';
export type SurfaceDisabledVariant = 'filled' | 'outline' | 'muted';
export type SurfaceSize = 'lg' | 'md' | 'sm' | 'xs';
export type SurfaceCorners = 'icon' | 'label';

const darkGlyph: ReadonlySet<IconColor> = new Set([
  'main',
  'white',
  'blue',
  'blueLight',
  'yellowLight',
  'greyLight',
]);

const mutedVar: Record<IconColor, string> = {
  subjects: 'var(--color-subjects-light)',
  after: 'var(--color-after-light)',
  reasons: 'var(--color-reasons-light)',
  departments: 'var(--color-departments-light)',
  rules: 'var(--color-rules-light)',
  ally: 'var(--color-ally-light)',
  opposite: 'var(--color-opposite-light)',
  solution: 'var(--color-solution-light)',
  costs: 'var(--color-costs-light)',
  stages: 'var(--color-stages-light)',
  result: 'var(--color-result-selected)',
  main: 'var(--color-general-yellow-light)',
  yellow: 'var(--color-general-yellow-light)',
  black: 'var(--color-general-grey-light)',
  white: 'var(--color-general-grey-light)',
  blueLight: 'var(--color-general-blue-light)',
  blue: 'var(--color-general-blue-light)',
  emerald: 'var(--color-general-emerald-light)',
  yellowLight: 'var(--color-general-yellow-light)',
  greyLight: 'var(--color-general-grey-light)',
  grey: 'var(--color-general-grey-light)',
};

const paintVar: Record<IconColor, string> = {
  subjects: 'var(--color-subjects-base)',
  after: 'var(--color-after-base)',
  reasons: 'var(--color-reasons-base)',
  departments: 'var(--color-departments-base)',
  rules: 'var(--color-rules-base)',
  ally: 'var(--color-ally-base)',
  opposite: 'var(--color-opposite-base)',
  solution: 'var(--color-solution-base)',
  costs: 'var(--color-costs-base)',
  stages: 'var(--color-stages-base)',
  result: 'var(--color-result-base)',
  main: 'var(--color-general-yellow)',
  yellow: 'var(--color-general-yellow)',
  black: 'var(--color-general-black)',
  white: 'var(--color-general-white)',
  blueLight: 'var(--color-general-blue-light)',
  blue: 'var(--color-general-blue)',
  emerald: 'var(--color-general-emerald)',
  yellowLight: 'var(--color-general-yellow-light)',
  greyLight: 'var(--color-general-grey-light)',
  grey: 'var(--color-general-grey)',
};

export function paintStyle(color: IconColor, secondaryColor?: IconColor): CSSProperties {
  return {
    ['--ib-paint' as string]: paintVar[color],
    ['--ib-muted' as string]: mutedVar[color],
    ...(secondaryColor != null ? { ['--ib-ink' as string]: paintVar[secondaryColor] } : {}),
  };
}

export function resolveSurfaceTone({
  variant,
  color,
  secondaryColor,
  disabledVariant,
  disabledClass = false,
}: {
  variant: SurfaceVariant;
  color: IconColor;
  secondaryColor?: IconColor;
  disabledVariant?: SurfaceDisabledVariant;
  disabledClass?: boolean;
}) {
  const look = disabledVariant ?? variant;
  if (disabledClass && look === 'muted' && variant === 'filled') {
    return secondaryColor === 'white' ? 'white' : 'black';
  }
  if (variant === 'filled') {
    if (secondaryColor == null) return darkGlyph.has(color) ? 'black' : 'white';
    if (secondaryColor === 'white' || secondaryColor === 'black') return secondaryColor;
    return 'custom';
  }
  return color === 'main' ? 'black' : undefined;
}

export const paintSurface = tv({
  base: 'box-border',
  variants: {
    radius: {
      small: 'rounded-small',
      base: 'rounded-base',
      large: 'rounded-large',
      circle: 'rounded-circle',
    },
    variant: {
      filled: 'bg-[var(--ib-paint)]',
      outline: 'bg-transparent text-[var(--ib-paint)]',
    },
    stroke: {
      true: 'border-rule border-solid border-current',
      false: 'border-none',
    },
    tone: {
      white: 'text-general-white',
      black: 'text-general-black',
      custom: 'text-[var(--ib-ink)]',
    },
    disabledLook: {
      filled:
        'disabled:bg-general-grey disabled:text-general-white disabled:shadow-none aria-disabled:bg-general-grey aria-disabled:text-general-white aria-disabled:shadow-none',
      outline:
        'disabled:bg-transparent disabled:text-general-grey disabled:shadow-none aria-disabled:bg-transparent aria-disabled:text-general-grey aria-disabled:shadow-none',
      muted: '',
      none: '',
    },
    corners: {
      icon: '',
      label: '',
    },
  },
  compoundVariants: [
    {
      disabledLook: 'outline',
      stroke: true,
      class:
        'disabled:border-general-grey aria-disabled:border-general-grey',
    },
    {
      disabledLook: 'muted',
      variant: 'filled',
      class:
        'disabled:bg-[var(--ib-muted)] disabled:text-general-black aria-disabled:bg-[var(--ib-muted)] aria-disabled:text-general-black',
    },
    {
      disabledLook: 'muted',
      variant: 'filled',
      tone: 'white',
      class: 'disabled:text-general-white aria-disabled:text-general-white',
    },
    {
      disabledLook: 'muted',
      variant: 'outline',
      class:
        'disabled:bg-transparent disabled:text-[var(--ib-muted)] aria-disabled:bg-transparent aria-disabled:text-[var(--ib-muted)]',
    },
    {
      radius: 'circle',
      corners: 'label',
      class: 'rounded-full',
    },
  ],
});

export function paintSurfaceClassName({
  variant = 'filled',
  color = 'main',
  radius,
  stroke = false,
  secondaryColor,
  disabledVariant,
  className,
  disabledClass = false,
  corners = 'icon',
}: {
  variant?: SurfaceVariant;
  color?: IconColor;
  radius?: SurfaceRadius;
  stroke?: boolean;
  secondaryColor?: IconColor;
  disabledVariant?: SurfaceDisabledVariant;
  className?: string;
  disabledClass?: boolean;
  corners?: SurfaceCorners;
}) {
  const look = disabledVariant ?? variant;
  const tone = resolveSurfaceTone({
    variant,
    color,
    secondaryColor,
    disabledVariant,
    disabledClass,
  });

  return paintSurface({
    radius: radius ?? (corners === 'label' ? 'base' : 'circle'),
    variant,
    stroke,
    tone,
    disabledLook: disabledClass ? look : 'none',
    corners,
    className,
  });
}
