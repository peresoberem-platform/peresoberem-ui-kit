import { forwardRef } from 'react';
import { Grid, type GridProps } from './Grid';
import { mapResponsive, spacing, type Responsive } from './responsiveLayout';

export interface SimpleGridProps extends GridProps {
  columns?: Responsive<number>;
  minChildWidth?: Responsive<number | string>;
}

export const SimpleGrid = forwardRef<HTMLDivElement, SimpleGridProps>(function SimpleGrid(
  { columns, minChildWidth, templateColumns, ...rest }, ref,
) {
  const tracks = mapResponsive(read => {
    const minimum = read(minChildWidth);
    if (minimum != null) return `repeat(auto-fit, minmax(min(100%, ${spacing(minimum)}), 1fr))`;
    const count = read(columns);
    if (count != null) return `repeat(${count}, minmax(0, 1fr))`;
    return read(templateColumns);
  });
  return <Grid ref={ref} {...rest} templateColumns={tracks} />;
});
