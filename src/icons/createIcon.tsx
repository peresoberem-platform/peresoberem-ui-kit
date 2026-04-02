import type { ComponentType, SVGProps } from 'react';

export type IconProps = Omit<SVGProps<SVGSVGElement>, 'width' | 'height'> & {
  /** Сторона квадрата, если не заданы отдельно width и height */
  size?: number | string;
  width?: number | string;
  height?: number | string;
  /** Пробрасывается в style.color (работает с currentColor в SVG) */
  color?: string;
};

type SvgComponent = ComponentType<SVGProps<SVGSVGElement>>;

export function createIcon(displayName: string, Svg: SvgComponent) {
  function Icon({ size, width, height, style, color, ...rest }: IconProps) {
    const w = width !== undefined ? width : size;
    const h = height !== undefined ? height : size;
    return (
      <Svg
        width={w}
        height={h}
        style={{ color, ...style }}
        focusable={false}
        {...rest}
      />
    );
  }
  Icon.displayName = displayName;
  return Icon;
}
