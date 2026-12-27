import type { ReactNode } from 'react';

import { countPaint, glyph, plate } from '../styles/surfaces/iconSurface.styles';
import type { SurfaceDisabledVariant, SurfaceRadius, SurfaceSize, SurfaceVariant } from '../styles/surfaces/surface.styles';

export function IconCountPlate({
  count,
  size,
  radius = 'circle',
  variant,
  disabled,
  disabledVariant,
}: {
  count: number;
  size: SurfaceSize;
  radius?: SurfaceRadius;
  variant: SurfaceVariant;
  disabled?: boolean;
  disabledVariant?: SurfaceDisabledVariant;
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
  rotated = false,
  animateGlyph = true,
}: {
  icon: ReactNode;
  count?: number;
  size: SurfaceSize;
  radius?: SurfaceRadius;
  variant: SurfaceVariant;
  disabled?: boolean;
  disabledVariant?: SurfaceDisabledVariant;
  rotated?: boolean;
  animateGlyph?: boolean;
}) {
  return (
    <>
      <span className={glyph({ rotated, animate: animateGlyph && !rotated })}>{icon}</span>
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
