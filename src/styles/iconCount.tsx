import type { ReactNode } from 'react';

import { tv } from './tv';

import type { SurfaceRadius } from './iconSurface';

type IconButtonSize = 'lg' | 'md' | 'sm' | 'xs';
type IconButtonVariant = 'filled' | 'outline';
type IconButtonDisabledVariant = 'filled' | 'outline' | 'muted';

const plate = tv({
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

export function countPaint({
  variant,
  disabled = false,
  disabledVariant,
}: {
  variant: IconButtonVariant;
  disabled?: boolean;
  disabledVariant?: IconButtonDisabledVariant;
}) {
  if (!disabled) return variant;
  const look = disabledVariant ?? variant;
  if (look === 'outline' || (look === 'muted' && variant === 'outline')) return 'disabledOutline';
  return 'disabledFilled';
}

export function IconCountPlate({
  count,
  size,
  radius = 'circle',
  variant,
  disabled,
  disabledVariant,
}: {
  count: number;
  size: IconButtonSize;
  radius?: SurfaceRadius;
  variant: IconButtonVariant;
  disabled?: boolean;
  disabledVariant?: IconButtonDisabledVariant;
}) {
  return (
    <span
      data-icon-count=""
      className={plate({
        size,
        radius: radius === 'circle' ? 'circle' : radius,
        paint: countPaint({ variant, disabled, disabledVariant }),
      })}
    >
      {count}
    </span>
  );
}

export function IconSurfaceContent({
  icon,
  count,
  size,
  radius = 'circle',
  variant,
  disabled,
  disabledVariant,
  glyphClassName,
}: {
  icon: ReactNode;
  count?: number;
  size: IconButtonSize;
  radius?: SurfaceRadius;
  variant: IconButtonVariant;
  disabled?: boolean;
  disabledVariant?: IconButtonDisabledVariant;
  glyphClassName?: string;
}) {
  return (
    <>
      <span className={glyphClassName}>{icon}</span>
      {count != null ? (
        <IconCountPlate
          count={count}
          size={size}
          radius={radius}
          variant={variant}
          disabled={disabled}
          disabledVariant={disabledVariant}
        />
      ) : null}
    </>
  );
}
