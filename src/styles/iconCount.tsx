import type { ReactNode } from 'react';

import { tv } from './tv';

type IconButtonSize = 'lg' | 'md' | 'sm' | 'xs';
type IconButtonVariant = 'filled' | 'outline';
type IconButtonShape = 'circle' | 'square';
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
    shape: {
      circle: '',
      square: 'rounded-small',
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
    { shape: 'circle', size: 'lg', class: 'rounded-large' },
    { shape: 'circle', size: 'md', class: 'rounded-base' },
    { shape: 'circle', size: 'sm', class: 'rounded-base' },
    { shape: 'circle', size: 'xs', class: 'rounded-small' },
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
  shape = 'circle',
  variant,
  disabled,
  disabledVariant,
}: {
  count: number;
  size: IconButtonSize;
  shape?: IconButtonShape;
  variant: IconButtonVariant;
  disabled?: boolean;
  disabledVariant?: IconButtonDisabledVariant;
}) {
  return (
    <span
      data-icon-count=""
      className={plate({
        size,
        shape,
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
  shape = 'circle',
  variant,
  disabled,
  disabledVariant,
  glyphClassName,
}: {
  icon: ReactNode;
  count?: number;
  size: IconButtonSize;
  shape?: IconButtonShape;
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
          shape={shape}
          variant={variant}
          disabled={disabled}
          disabledVariant={disabledVariant}
        />
      ) : null}
    </>
  );
}
