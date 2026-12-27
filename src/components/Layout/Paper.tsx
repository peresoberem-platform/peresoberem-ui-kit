import { forwardRef, type HTMLAttributes } from 'react';

import type { SurfaceRadius } from '../../styles/surfaces/surface.styles';
import { tv } from '../../styles/tv';

export type PaperRadius = SurfaceRadius;

export interface PaperProps extends HTMLAttributes<HTMLDivElement> {
  radius?: PaperRadius;
}

const paper = tv({
  base: 'box-border bg-general-white shadow-raised',
  variants: {
    radius: {
      small: 'rounded-small',
      base: 'rounded-base',
      large: 'rounded-large',
      circle: 'rounded-circle',
    },
  },
  defaultVariants: { radius: 'base' },
});

export const Paper = forwardRef<HTMLDivElement, PaperProps>(function Paper(
  { radius = 'base', className, ...rest },
  ref,
) {
  return <div ref={ref} className={paper({ radius, className })} {...rest} />;
});
