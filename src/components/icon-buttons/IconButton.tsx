import { clsx } from 'clsx';
import type { ButtonHTMLAttributes, ElementType, ReactNode } from 'react';
import { forwardRef } from 'react';

import type { IconColor } from '../../icons/color';
import { BaseButton } from '../buttons/BaseButton';

import { iconSurfaceClassName } from './iconSurface';
import styles from './IconButton.module.scss';

export type { IconColor };

export type IconButtonSize = 'lg' | 'md' | 'sm' | 'xs';
export type IconButtonVariant = 'filled' | 'outline';
export type IconButtonShape = 'circle' | 'square';
export type IconButtonIconTone = 'light' | 'dark';
export type IconButtonDisabledVariant = 'filled' | 'outline' | 'muted';

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  size?: IconButtonSize;
  variant?: IconButtonVariant;
  color?: IconColor;
  shape?: IconButtonShape;
  stroke?: boolean;
  rotated?: boolean;
  iconTone?: IconButtonIconTone;
  disabledVariant?: IconButtonDisabledVariant;
  icon: ReactNode;
  component?: ElementType;
  href?: string;
  to?: string;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  {
    size = 'md',
    variant = 'filled',
    color = 'main',
    shape = 'circle',
    stroke = false,
    rotated = false,
    iconTone,
    disabledVariant,
    icon,
    className,
    component,
    ...rest
  },
  ref,
) {
  const Root = component ?? BaseButton;

  return (
    <Root
      ref={ref}
      className={iconSurfaceClassName({
        size,
        variant,
        color,
        shape,
        stroke,
        iconTone,
        disabledVariant,
        className: clsx(styles.button, className),
        disabledClass: true,
      })}
      {...rest}
    >
      <span className={clsx(styles.icon, rotated && styles.rotated)}>{icon}</span>
    </Root>
  );
});
