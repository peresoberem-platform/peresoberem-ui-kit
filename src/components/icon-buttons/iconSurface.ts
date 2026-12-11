import { clsx } from 'clsx';

import type { IconColor } from '../../icons/color';

import styles from './IconButton.module.scss';

type IconButtonSize = 'lg' | 'md' | 'sm' | 'xs';
type IconButtonVariant = 'filled' | 'outline';
type IconButtonShape = 'circle' | 'square';
type IconButtonIconTone = 'light' | 'dark';
type IconButtonDisabledVariant = 'filled' | 'outline' | 'muted';

const darkGlyph: ReadonlySet<IconColor> = new Set(['main', 'white', 'blue', 'blueLight']);

export function iconSurfaceClassName({
  size = 'md',
  variant = 'filled',
  color = 'main',
  shape = 'circle',
  stroke = false,
  iconTone,
  disabledVariant,
  className,
  disabledClass = false,
}: {
  size?: IconButtonSize;
  variant?: IconButtonVariant;
  color?: IconColor;
  shape?: IconButtonShape;
  stroke?: boolean;
  iconTone?: IconButtonIconTone;
  disabledVariant?: IconButtonDisabledVariant;
  className?: string;
  disabledClass?: boolean;
}) {
  const look = disabledVariant ?? variant;
  const tone =
    variant === 'filled'
      ? (iconTone ?? (darkGlyph.has(color) ? 'dark' : 'light'))
      : color === 'main'
        ? 'dark'
        : undefined;

  return clsx(
    styles[`size-${size}`],
    styles[`shape-${shape}`],
    styles[`color-${color}`],
    styles[`variant-${variant}`],
    disabledClass && styles[`disabled-${look}`],
    tone && styles[`glyph-${tone}`],
    stroke && styles.stroke,
    className,
  );
}
