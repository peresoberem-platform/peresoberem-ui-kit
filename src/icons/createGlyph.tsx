import type { ComponentType, CSSProperties, SVGProps } from 'react';
import { tv } from 'tailwind-variants';

export type { IconColor } from './color';

export type GlyphProps = {
  className?: string;
  style?: CSSProperties;
} & Omit<SVGProps<SVGSVGElement>, 'width' | 'height' | 'className' | 'style'>;

const glyph = tv({
  base: 'inline-flex size-[1em] text-inherit leading-none [&_svg]:block [&_svg]:size-full',
});

export function createGlyph(displayName: string, Svg: ComponentType<SVGProps<SVGSVGElement>>) {
  function Glyph({ className, style, ...rest }: GlyphProps) {
    return (
      <span className={glyph({ className })} style={style}>
        <Svg {...rest} focusable={false} aria-hidden />
      </span>
    );
  }
  Glyph.displayName = displayName;
  return Glyph;
}
