import type { ComponentType, CSSProperties, SVGProps } from 'react';

import styles from './glyph.module.scss';

export type { IconColor } from './color';

export type GlyphProps = {
  className?: string;
  style?: CSSProperties;
} & Omit<SVGProps<SVGSVGElement>, 'width' | 'height' | 'className' | 'style'>;

export function createGlyph(displayName: string, Svg: ComponentType<SVGProps<SVGSVGElement>>) {
  function Glyph({ className, style, ...rest }: GlyphProps) {
    return (
      <span className={className ? `${styles.root} ${className}` : styles.root} style={style}>
        <Svg {...rest} focusable={false} aria-hidden />
      </span>
    );
  }
  Glyph.displayName = displayName;
  return Glyph;
}
