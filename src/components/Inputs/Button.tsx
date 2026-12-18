import { Button as ButtonPrimitive } from '@base-ui/react/button';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';

import type { IconColor } from '../../icons/color';
import { textButton } from '../../styles/button';
import { tv } from '../../styles/tv';

import { iconPaintStyle, iconSurfaceClassName } from './iconSurface';
import type {
  IconButtonDisabledVariant,
  IconButtonSecondaryColor,
  IconButtonShape,
  IconButtonVariant,
} from './IconButton';

export type ButtonVariant = IconButtonVariant;
export type ButtonSize = 'lg' | 'md' | 'sm' | 'xs';
export type ButtonShape = IconButtonShape;
export type ButtonSecondaryColor = IconButtonSecondaryColor;
export type ButtonDisabledVariant = IconButtonDisabledVariant;

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  variant?: ButtonVariant;
  color?: IconColor;
  shape?: ButtonShape;
  stroke?: boolean;
  secondaryColor?: ButtonSecondaryColor;
  disabledVariant?: ButtonDisabledVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  fixedSize?: boolean;
  icon?: ReactNode;
  children: ReactNode;
}

const iconSlot = tv({
  base: 'inline-flex shrink-0 items-center justify-center',
  variants: {
    size: {
      lg: 'size-8 text-[40px]',
      md: 'ml-[5px] size-4 text-[20px]',
      sm: 'ml-[5px] size-4 text-[20px]',
      xs: 'size-4 text-[20px]',
    },
  },
});

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'filled',
    color = 'main',
    shape = 'circle',
    stroke = false,
    secondaryColor,
    disabledVariant,
    size = 'md',
    fullWidth = false,
    fixedSize = false,
    icon,
    children,
    className,
    type = 'button',
    style,
    ...rest
  },
  ref,
) {
  return (
    <ButtonPrimitive
      ref={ref}
      type={type}
      style={{ ...iconPaintStyle(color, secondaryColor), ...style }}
      className={textButton({
        size,
        fixedSize,
        fullWidth,
        leadingIcon: icon != null,
        className: iconSurfaceClassName({
          variant,
          color,
          shape,
          stroke,
          secondaryColor,
          disabledVariant,
          disabledClass: true,
          className: [stroke ? '' : 'disabled:border-0', className].filter(Boolean).join(' '),
          corners: 'label',
          sized: false,
        }),
      })}
      {...rest}
    >
      {icon != null ? <span className={iconSlot({ size })}>{icon}</span> : null}
      {children}
    </ButtonPrimitive>
  );
});
