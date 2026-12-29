import type { ComponentType, CSSProperties, SVGProps } from 'react';
import { tv } from '../styles/tv';

export type WordmarkProps = {
  className?: string;
  style?: CSSProperties;
} & Omit<SVGProps<SVGSVGElement>, 'width' | 'height' | 'className' | 'style'>;

const wordmark = tv({
  base: 'inline-flex size-full leading-none [&_svg]:block [&_svg]:size-full',
});

export function createWordmark(displayName: string, Svg: ComponentType<SVGProps<SVGSVGElement>>) {
  function Wordmark({ className, style, ...rest }: WordmarkProps) {
    return (
      <span className={wordmark({ className })} style={style}>
        <Svg {...rest} focusable={false} aria-hidden />
      </span>
    );
  }
  Wordmark.displayName = displayName;
  return Wordmark;
}
