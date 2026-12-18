import { forwardRef, type HTMLAttributes } from 'react';
import { tv } from 'tailwind-variants';

export type ContainerMaxWidth = 'sm' | 'md' | 'lg' | 'xl' | false;

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  maxWidth?: ContainerMaxWidth;
  fixed?: boolean;
  disableGutters?: boolean;
  disableVerticalGutters?: boolean;
}

const container = tv({
  base: 'box-border w-full mx-auto',
  variants: {
    gutters: {
      true: 'px-[20px]',
      false: '',
    },
    verticalGutters: {
      true: 'py-[20px]',
      false: '',
    },
    maxWidth: {
      false: '',
      sm: '',
      md: 'md:max-w-[768px]',
      lg: 'lg:max-w-[1080px]',
      xl: 'xl:max-w-[1440px]',
    },
    fixed: {
      true: '',
      false: '',
    },
  },
  compoundVariants: [
    { fixed: true, maxWidth: false, class: 'md:max-w-[768px] lg:max-w-[1080px] xl:max-w-[1440px]' },
    { fixed: true, maxWidth: 'sm', class: 'md:max-w-[768px] lg:max-w-[1080px] xl:max-w-[1440px]' },
    { fixed: true, maxWidth: 'md', class: 'md:max-w-[768px]' },
    { fixed: true, maxWidth: 'lg', class: 'md:max-w-[768px] lg:max-w-[1080px]' },
    { fixed: true, maxWidth: 'xl', class: 'md:max-w-[768px] lg:max-w-[1080px] xl:max-w-[1440px]' },
  ],
  defaultVariants: { gutters: true, verticalGutters: true, maxWidth: 'xl', fixed: false },
});

export const Container = forwardRef<HTMLDivElement, ContainerProps>(function Container(
  {
    maxWidth = 'xl',
    fixed = false,
    disableGutters = false,
    disableVerticalGutters = false,
    className,
    ...rest
  },
  ref,
) {
  return (
    <div
      ref={ref}
      className={container({
        maxWidth,
        fixed,
        gutters: !disableGutters,
        verticalGutters: !disableVerticalGutters,
        className,
      })}
      {...rest}
    />
  );
});
