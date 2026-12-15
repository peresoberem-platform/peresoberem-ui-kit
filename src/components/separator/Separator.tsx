import { Separator as SeparatorPrimitive } from '@base-ui/react/separator';
import { forwardRef, type HTMLAttributes } from 'react';
import { tv } from 'tailwind-variants';

export type SeparatorOrientation = 'horizontal' | 'vertical';
export type SeparatorVariant = 'fullWidth' | 'inset' | 'middle' | (string & {});

export interface SeparatorProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  flexItem?: boolean;
  orientation?: SeparatorOrientation;
  variant?: SeparatorVariant;
}

const separator = tv({
  base: 'box-border shrink-0 m-0 border-none bg-general-grey',
  variants: {
    orientation: {
      horizontal: 'w-full h-[1.5px]',
      vertical: 'w-[1.5px] h-full',
    },
    flexItem: {
      true: 'self-stretch h-auto',
      false: '',
    },
    inset: {
      true: '',
      false: '',
    },
    middle: {
      true: '',
      false: '',
    },
  },
  compoundVariants: [
    {
      orientation: 'horizontal',
      inset: true,
      middle: false,
      class: 'w-[calc(100%-(var(--spacing)*4))] ml-4',
    },
    {
      orientation: 'horizontal',
      middle: true,
      class: 'w-[calc(100%-(var(--spacing)*8))] mx-4',
    },
    {
      orientation: 'vertical',
      inset: true,
      middle: false,
      flexItem: false,
      class: 'h-[calc(100%-(var(--spacing)*4))] mt-4',
    },
    {
      orientation: 'vertical',
      middle: true,
      flexItem: false,
      class: 'h-[calc(100%-(var(--spacing)*8))] my-4',
    },
  ],
});

export const Separator = forwardRef<HTMLDivElement, SeparatorProps>(function Separator(
  {
    flexItem = false,
    orientation = 'horizontal',
    variant = 'fullWidth',
    className,
    ...rest
  },
  ref,
) {
  const middle = variant === 'middle';
  const inset = variant === 'inset' || middle;

  return (
    <SeparatorPrimitive
      ref={ref}
      orientation={orientation}
      className={separator({ orientation, flexItem, inset, middle, className })}
      {...rest}
    />
  );
});
