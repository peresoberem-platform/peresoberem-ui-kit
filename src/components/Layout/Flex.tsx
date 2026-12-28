import { forwardRef } from 'react';
import { cssLength, containerValues, layoutProps, type ContainerProps, type Property } from './responsiveLayout';

export interface FlexProps extends ContainerProps {
  direction?: Property<'flexDirection'>;
  align?: Property<'alignItems'>;
  justify?: Property<'justifyContent'>;
  wrap?: Property<'flexWrap'>;
  basis?: Property<'flexBasis'>;
  grow?: Property<'flexGrow'>;
  shrink?: Property<'flexShrink'>;
  flexDirection?: Property<'flexDirection'>;
  flexWrap?: Property<'flexWrap'>;
  flexBasis?: Property<'flexBasis'>;
  flexGrow?: Property<'flexGrow'>;
  flexShrink?: Property<'flexShrink'>;
}

export const Flex = forwardRef<HTMLDivElement, FlexProps>(function Flex(
  {
    direction, align, justify, wrap, basis, grow, shrink,
    flexDirection, flexWrap, flexBasis, flexGrow, flexShrink,
    inline, gap, rowGap, columnGap, alignItems, alignContent, justifyItems, justifyContent,
    className, style, ...rest
  },
  ref,
) {
  const container = { inline, gap, rowGap, columnGap, alignItems, alignContent, justifyItems, justifyContent };
  const layout = layoutProps(className, style, read => ({
    ...containerValues(container, read, 'flex'),
    'flex-direction': read(flexDirection) ?? read(direction),
    'align-items': read(alignItems) ?? read(align),
    'justify-content': read(justifyContent) ?? read(justify),
    'flex-wrap': read(flexWrap) ?? read(wrap),
    'flex-basis': cssLength(read(flexBasis) ?? read(basis)),
    'flex-grow': read(flexGrow) ?? read(grow),
    'flex-shrink': read(flexShrink) ?? read(shrink),
  }));
  return <div ref={ref} {...rest} {...layout} />;
});
