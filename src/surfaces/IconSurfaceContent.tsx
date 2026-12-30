import type { ReactNode } from 'react';

import { countPaint, glyph, plate } from '../styles/surfaces/iconSurface.styles';
import type { SurfaceDisabledVariant, SurfaceRadius, SurfaceSize, SurfaceVariant } from '../styles/surfaces/surface.styles';

export type IconSize = SurfaceSize | number;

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
  iconSize = size,
  radius = 'circle',
  variant,
  disabled,
  disabledVariant,
  rotated = false,
  animateGlyph = true,
}: {
  icon: ReactNode;
  iconSize?: IconSize;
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
      <span
        className={glyph({ size: typeof iconSize === 'string' ? iconSize : undefined, rotated, animate: animateGlyph && !rotated })}
        style={typeof iconSize === 'number' ? { fontSize: iconSize } : undefined}
      >
        {icon}
      </span>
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
