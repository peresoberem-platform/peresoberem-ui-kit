import { forwardRef, type HTMLAttributes } from 'react';
import { layoutProps, type Property, type Responsive } from './responsiveLayout';

type Span = Responsive<number | 'auto'>;
export interface GridItemProps extends HTMLAttributes<HTMLDivElement> {
  colSpan?: Span;
  rowSpan?: Span;
  colStart?: Property<'gridColumnStart'>;
  colEnd?: Property<'gridColumnEnd'>;
  rowStart?: Property<'gridRowStart'>;
  rowEnd?: Property<'gridRowEnd'>;
  area?: Property<'gridArea'>;
  alignSelf?: Property<'alignSelf'>;
  justifySelf?: Property<'justifySelf'>;
}

function lines(start: string | number | undefined, end: string | number | undefined, span?: number | 'auto') {
  const tracks = typeof span === 'number' ? `span ${span}` : span;
  return [start ?? (end == null ? undefined : tracks), end ?? tracks];
}

export const GridItem = forwardRef<HTMLDivElement, GridItemProps>(function GridItem(
  { colSpan, rowSpan, colStart, colEnd, rowStart, rowEnd, area, alignSelf, justifySelf, className, style, ...rest },
  ref,
) {
  const layout = layoutProps(className, style, read => {
    const [columnStart, columnEnd] = lines(read(colStart), read(colEnd), read(colSpan));
    const [firstRow, lastRow] = lines(read(rowStart), read(rowEnd), read(rowSpan));
    return {
      'grid-area': read(area),
      'grid-column-start': columnStart,
      'grid-column-end': columnEnd,
      'grid-row-start': firstRow,
      'grid-row-end': lastRow,
      'align-self': read(alignSelf),
      'justify-self': read(justifySelf),
    };
  });
  return <div ref={ref} {...rest} {...layout} />;
});
