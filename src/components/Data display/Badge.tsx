import type { HTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';

import type { IconColor } from '../../icons/color';
import { textButton } from '../../styles/button';
import { iconPaintStyle, iconSurfaceClassName } from '../../styles/iconSurface';
import { tv } from '../../styles/tv';

import type { ButtonSecondaryColor, ButtonSize, ButtonVariant } from '../Inputs/Button';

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

export interface BadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  variant?: ButtonVariant;
  color?: IconColor;
  stroke?: boolean;
  secondaryColor?: ButtonSecondaryColor;
  size?: ButtonSize;
  icon?: ReactNode;
  children: ReactNode;
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  {
    variant = 'filled',
    color = 'main',
    stroke = false,
    secondaryColor,
    size = 'md',
    icon,
    children,
    className,
    style,
    ...rest
  },
  ref,
) {
  return (
    <span
      ref={ref}
      {...rest}
      style={{ ...iconPaintStyle(color, secondaryColor), ...style }}
      className={textButton({
        size,
        leadingIcon: icon != null,
        className: iconSurfaceClassName({
          variant,
          color,
          stroke,
          secondaryColor,
          className: ['cursor-default min-w-0 hover:shadow-none', className].filter(Boolean).join(' '),
          corners: 'label',
          sized: false,
        }),
      })}
    >
      {icon != null ? <span className={iconSlot({ size })}>{icon}</span> : null}
      {children}
    </span>
  );
});
