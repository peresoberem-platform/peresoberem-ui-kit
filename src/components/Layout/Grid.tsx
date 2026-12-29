import { forwardRef } from 'react';
import { cssLength, containerValues, layoutProps, type ContainerProps, type Property } from './responsiveLayout';

export interface GridProps extends ContainerProps {
  templateColumns?: Property<'gridTemplateColumns'>;
  templateRows?: Property<'gridTemplateRows'>;
  templateAreas?: Property<'gridTemplateAreas'>;
  autoColumns?: Property<'gridAutoColumns'>;
  autoRows?: Property<'gridAutoRows'>;
  autoFlow?: Property<'gridAutoFlow'>;
  column?: Property<'gridColumn'>;
  row?: Property<'gridRow'>;
}

export const Grid = forwardRef<HTMLDivElement, GridProps>(function Grid(
  {
    templateColumns, templateRows, templateAreas, autoColumns, autoRows, autoFlow, column, row,
    inline, gap, rowGap, columnGap, alignItems, alignContent, justifyItems, justifyContent,
    className, style, ...rest
  },
  ref,
) {
  const container = { inline, gap, rowGap, columnGap, alignItems, alignContent, justifyItems, justifyContent };
  const layout = layoutProps(className, style, read => ({
    ...containerValues(container, read, 'grid'),
    'grid-template-columns': cssLength(read(templateColumns)),
    'grid-template-rows': cssLength(read(templateRows)),
    'grid-template-areas': read(templateAreas),
    'grid-auto-columns': cssLength(read(autoColumns)),
    'grid-auto-rows': cssLength(read(autoRows)),
    'grid-auto-flow': read(autoFlow),
    'grid-column': read(column),
    'grid-row': read(row),
  }));
  return <div ref={ref} {...rest} {...layout} />;
});
