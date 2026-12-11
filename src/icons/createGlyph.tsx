import type { ComponentType, CSSProperties, SVGProps } from 'react';

import { iconColorVar, type IconColor } from './color';
import styles from './glyph.module.scss';

export type { IconColor } from './color';

export type GlyphProps = {
  className?: string;
  style?: CSSProperties;
  size?: number;
  color?: IconColor;
} & Omit<SVGProps<SVGSVGElement>, 'width' | 'height' | 'className' | 'style'>;

export function createGlyph(displayName: string, Svg: ComponentType<SVGProps<SVGSVGElement>>) {
  function Glyph({ className, style, size, color, ...rest }: GlyphProps) {
    const paint: CSSProperties = {
      ...style,
      ...(size != null ? { width: size, height: size } : null),
      ...(color ? { color: iconColorVar[color] } : null),
    };
    return (
      <span className={className ? `${styles.root} ${className}` : styles.root} style={paint}>
        <Svg {...rest} focusable={false} aria-hidden />
      </span>
    );
  }
  Glyph.displayName = displayName;
  return Glyph;
}
