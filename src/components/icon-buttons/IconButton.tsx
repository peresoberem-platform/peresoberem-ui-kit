import { clsx } from 'clsx';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';

import type { IconColor } from '../../icons/color';
import { BaseButton } from '../buttons/BaseButton';

import styles from './IconButton.module.scss';

export type { IconColor };

export type IconButtonSize = 'lg' | 'md' | 'sm' | 'xs';
export type IconButtonVariant = 'filled' | 'outline';
export type IconButtonShape = 'circle' | 'square';
export type IconButtonIconTone = 'light' | 'dark';
export type IconButtonDisabledVariant = 'filled' | 'outline' | 'muted';

const darkGlyph: ReadonlySet<IconColor> = new Set(['main', 'white', 'blue', 'blueLight']);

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
    ...rest
  },
  ref,
) {
  const look = disabledVariant ?? variant;
  const tone =
    variant === 'filled'
      ? (iconTone ?? (darkGlyph.has(color) ? 'dark' : 'light'))
      : color === 'main'
        ? 'dark'
        : undefined;

  return (
    <BaseButton
      ref={ref}
      className={clsx(
        styles.button,
        styles[`size-${size}`],
        styles[`shape-${shape}`],
        styles[`color-${color}`],
        styles[`variant-${variant}`],
        styles[`disabled-${look}`],
        tone && styles[`glyph-${tone}`],
        stroke && styles.stroke,
        className,
      )}
      {...rest}
    >
      <span className={clsx(styles.icon, rotated && styles.rotated)}>{icon}</span>
    </BaseButton>
  );
});
