import type { CSSProperties } from 'react';
import { tv } from 'tailwind-variants';

import '../../styles/icon-surface.css';

import type { IconColor } from '../../icons/color';

type IconButtonSize = 'lg' | 'md' | 'sm' | 'xs';
type IconButtonVariant = 'filled' | 'outline';
type IconButtonShape = 'circle' | 'square';
type IconButtonIconTone = 'light' | 'dark';
type IconButtonDisabledVariant = 'filled' | 'outline' | 'muted';

const darkGlyph: ReadonlySet<IconColor> = new Set(['main', 'white', 'blue', 'blueLight']);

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
};

export function iconPaintStyle(color: IconColor): CSSProperties {
  return {
    ['--ib-paint' as string]: paintVar[color],
    ['--ib-muted' as string]: mutedVar[color],
  };
}

const paint = (base: string, muted: string) =>
  `[--ib-paint:var(${base})] [--ib-muted:var(${muted})]`;

export const iconSurface = tv({
  base: 'box-border inline-flex items-center justify-center leading-none',
  variants: {
    size: {
      lg: 'size-20 min-w-20 min-h-20 p-[5.25px] text-[69.5px]',
      md: 'size-10 min-w-10 min-h-10 p-[5.25px] text-[29.5px]',
      sm: 'size-[30px] min-w-[30px] min-h-[30px] p-[5px] text-[20px]',
      xs: 'size-5 min-w-5 min-h-5 p-[1.25px] text-[17.5px]',
    },
    shape: {
      circle: 'rounded-[50%]',
      square: 'rounded-small',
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
    },
    variant: {
      filled: 'bg-[var(--ib-paint)]',
      outline: 'bg-transparent text-[var(--ib-paint)]',
    },
    stroke: {
      true: 'icon-stroke',
      false: '',
    },
    tone: {
      light: 'text-general-white',
      dark: 'text-general-black',
    },
    disabledLook: {
      filled:
        'disabled:bg-general-grey disabled:text-general-white disabled:shadow-none',
      outline:
        'disabled:bg-transparent disabled:text-general-grey disabled:shadow-none',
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
      class: 'disabled:bg-[var(--ib-muted)] disabled:text-general-black',
    },
    {
      disabledLook: 'muted',
      variant: 'filled',
      tone: 'light',
      class: 'disabled:text-general-white',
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
      class: 'disabled:bg-transparent disabled:text-[var(--ib-muted)]',
    },
    {
      disabledLook: 'muted',
      variant: 'outline',
      stroke: true,
      class: 'icon-stroke-muted',
    },
  ],
});

export function iconSurfaceClassName({
  size = 'md',
  variant = 'filled',
  color = 'main',
  shape = 'circle',
  stroke = false,
  iconTone,
  disabledVariant,
  className,
  disabledClass = false,
}: {
  size?: IconButtonSize;
  variant?: IconButtonVariant;
  color?: IconColor;
  shape?: IconButtonShape;
  stroke?: boolean;
  iconTone?: IconButtonIconTone;
  disabledVariant?: IconButtonDisabledVariant;
  className?: string;
  disabledClass?: boolean;
}) {
  const look = disabledVariant ?? variant;
  const tone =
    variant === 'filled'
      ? (iconTone ?? (darkGlyph.has(color) ? 'dark' : 'light'))
      : color === 'main'
        ? 'dark'
        : undefined;

  return iconSurface({
    size,
    shape,
    color,
    variant,
    stroke,
    tone,
    disabledLook: disabledClass ? look : 'none',
    className,
  });
}
