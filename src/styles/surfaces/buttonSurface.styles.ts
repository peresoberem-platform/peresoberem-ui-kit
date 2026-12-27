import type { IconColor } from '../../icons/color';
import { buttonPress, buttonReset } from '../buttonBase.styles';
import { tv } from '../tv';

import {
  labelSurfaceClassName,
  type LabelIconPosition,
  type LabelSize,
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
    'min-w-[64px]',
  ],
  variants: {
    fixedSize: {
      true: '',
      false: '',
    },
    fullWidth: {
      true: 'w-full',
      false: '',
    },
    size: {
      xl: '',
      lg: '',
      md: '',
      sm: '',
      xs: '',
    },
  },
  compoundVariants: [
    { size: 'lg', fixedSize: true, fullWidth: false, class: 'w-[120px]' },
    { size: 'md', fixedSize: true, fullWidth: false, class: 'w-[120px]' },
    { size: 'sm', fixedSize: true, fullWidth: false, class: 'w-[120px]' },
    { size: 'xs', fixedSize: true, fullWidth: false, class: 'w-[120px]' },
    { size: 'xl', fixedSize: true, fullWidth: false, class: 'w-[180px]' },
  ],
  defaultVariants: {
    size: 'md',
    fixedSize: false,
    fullWidth: false,
  },
});

export function buttonSurfaceClassName({
  size = 'md',
  square = false,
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
  fixedSize = false,
  fullWidth = false,
}: {
  size?: LabelSize;
  square?: boolean;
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
  fixedSize?: boolean;
  fullWidth?: boolean;
}) {
  return buttonSurface({
    size,
    fixedSize: fixedSize && !square,
    fullWidth: fullWidth && !square,
    className: labelSurfaceClassName({
      size,
      square,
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
