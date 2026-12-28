import type { IconColor } from '../../icons/color';
import { buttonPress, buttonReset } from '../buttonBase.styles';
import { tv } from '../tv';

import {
  labelSurfaceClassName,
  type LabelIconPosition,
  type LabelSize,
  type SurfaceWidth,
  type LabelWeight,
} from './labelSurface.styles';
import type {
  SurfaceDisabledVariant,
  SurfaceRadius,
  SurfaceVariant,
} from './surface.styles';

export const buttonSurface = tv({
  extend: buttonReset,
  base: [
    buttonPress(),
    'disabled:cursor-not-allowed disabled:shadow-none',
  ],
});

export function buttonSurfaceClassName({
  size = 'md',
  width = 'auto',
  variant = 'filled',
  color = 'main',
  radius,
  stroke = false,
  secondaryColor,
  disabledVariant,
  className,
  disabledClass = true,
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
  iconPosition?: LabelIconPosition;
}) {
  return buttonSurface({
    className: labelSurfaceClassName({
      size,
      width,
      variant,
      color,
      radius,
      stroke,
      secondaryColor,
      disabledVariant,
      disabledClass,
      weight,
      uppercase,
      leadingIcon,
      trailingIcon,
      className,
    }),
  });
}
