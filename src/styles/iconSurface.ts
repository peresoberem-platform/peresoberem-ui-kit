import type { CSSProperties } from 'react';
import { tv } from './tv';

import './icon-surface.css';

import type { IconColor } from '../icons/color';

type IconButtonSize = 'lg' | 'md' | 'sm' | 'xs';
type IconButtonVariant = 'filled' | 'outline';
export type SurfaceRadius = 'small' | 'base' | 'large' | 'circle';
type SecondaryColor = IconColor;
type IconButtonDisabledVariant = 'filled' | 'outline' | 'muted';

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

export function iconPaintStyle(color: IconColor, secondaryColor?: IconColor): CSSProperties {
  return {
    ['--ib-paint' as string]: paintVar[color],
    ['--ib-muted' as string]: mutedVar[color],
    ...(secondaryColor != null ? { ['--ib-ink' as string]: paintVar[secondaryColor] } : {}),
  };
}

const paint = (base: string, muted: string) =>
  `[--ib-paint:var(${base})] [--ib-muted:var(${muted})]`;

export const iconSurface = tv({
  base: 'box-border inline-flex items-center justify-center leading-none',
  variants: {
    size: {
      lg: 'size-16 min-w-16 min-h-16 p-[5.25px] text-[69.5px]',
      md: 'size-8 min-w-8 min-h-8 p-[5.25px] text-[29.5px]',
      sm: 'size-[30px] min-w-[30px] min-h-[30px] p-1 text-[20px]',
      xs: 'size-4 min-w-4 min-h-4 p-[1.25px] text-[17.5px]',
    },
    count: {
      true: 'group w-auto min-w-0',
      false: '',
    },
    radius: {
      small: 'rounded-small',
      base: 'rounded-base',
      large: 'rounded-large',
      circle: 'rounded-circle',
    },
    color: {
      subjects: paint('--color-subjects-base', '--color-subjects-light'),
      after: paint('--color-after-base', '--color-after-light'),
      reasons: paint('--color-reasons-base', '--color-reasons-light'),
      departments: paint('--color-departments-base', '--color-departments-light'),
      rules: paint('--color-rules-base', '--color-rules-light'),
      ally: paint('--color-ally-base', '--color-ally-light'),
      opposite: paint('--color-opposite-base', '--color-opposite-light'),
      solution: paint('--color-solution-base', '--color-solution-light'),
      costs: paint('--color-costs-base', '--color-costs-light'),
      stages: paint('--color-stages-base', '--color-stages-light'),
      result: paint('--color-result-base', '--color-result-selected'),
      main: paint('--color-general-yellow', '--color-general-yellow-light'),
      yellow: paint('--color-general-yellow', '--color-general-yellow-light'),
      black: paint('--color-general-black', '--color-general-grey-light'),
      white: paint('--color-general-white', '--color-general-grey-light'),
      blueLight: paint('--color-general-blue-light', '--color-general-blue-light'),
      blue: paint('--color-general-blue', '--color-general-blue-light'),
      emerald: paint('--color-general-emerald', '--color-general-emerald-light'),
      yellowLight: paint('--color-general-yellow-light', '--color-general-yellow-light'),
      greyLight: paint('--color-general-grey-light', '--color-general-grey-light'),
      grey: paint('--color-general-grey', '--color-general-grey-light'),
    },
    variant: {
      filled: 'bg-[var(--ib-paint)]',
      outline: 'bg-transparent text-[var(--ib-paint)]',
    },
    stroke: {
      true: 'icon-stroke',
      false: '',
    },
    corners: {
      icon: '',
      label: '',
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
  },
  compoundVariants: [
    {
      disabledLook: 'outline',
      stroke: true,
      class: 'icon-stroke-disabled',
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
      radius: 'circle',
      count: true,
      class: 'rounded-full',
    },
    {
      radius: 'circle',
      corners: 'label',
      class: 'rounded-full',
    },
    {
      disabledLook: 'muted',
      variant: 'filled',
      stroke: true,
      class: 'icon-stroke-muted',
    },
    {
      disabledLook: 'muted',
      variant: 'outline',
      class:
        'disabled:bg-transparent disabled:text-[var(--ib-muted)] aria-disabled:bg-transparent aria-disabled:text-[var(--ib-muted)]',
    },
    {
      disabledLook: 'muted',
      variant: 'outline',
      stroke: true,
      class: 'icon-stroke-muted',
    },
    {
      count: true,
      size: 'lg',
      class: 'h-16 min-h-16 gap-2 p-2 text-[40px]',
    },
    {
      count: true,
      size: 'md',
      class: 'h-8 min-h-8 gap-2 p-2 text-[20px]',
    },
    {
      count: true,
      size: 'sm',
      class: 'h-[30px] min-h-[30px] gap-1 p-1 text-[20px]',
    },
    {
      count: true,
      size: 'xs',
      class: 'h-4 min-h-4 gap-1 py-0 pr-1 pl-0 text-[20px]',
    },
  ],
});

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
  size?: IconButtonSize;
  variant?: IconButtonVariant;
  color?: IconColor;
  radius?: SurfaceRadius;
  stroke?: boolean;
  secondaryColor?: SecondaryColor;
  disabledVariant?: IconButtonDisabledVariant;
  className?: string;
  disabledClass?: boolean;
  corners?: 'icon' | 'label';
  sized?: boolean;
  count?: boolean;
}) {
  const look = disabledVariant ?? variant;
  const tone =
    look === 'muted' && variant === 'filled'
      ? secondaryColor === 'white'
        ? 'white'
        : 'black'
      : variant === 'filled'
        ? secondaryColor == null
          ? darkGlyph.has(color)
            ? 'black'
            : 'white'
          : secondaryColor === 'white' || secondaryColor === 'black'
            ? secondaryColor
            : 'custom'
        : color === 'main'
          ? 'black'
          : undefined;

  return iconSurface({
    ...(sized ? { size } : {}),
    radius: radius ?? (corners === 'label' ? 'base' : 'circle'),
    color,
    variant,
    stroke,
    corners,
    tone,
    disabledLook: disabledClass ? look : 'none',
    count,
    className,
  });
}
