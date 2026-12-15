import { Avatar as AvatarPrimitive } from '@base-ui/react/avatar';
import { forwardRef, type ComponentProps } from 'react';
import { tv } from 'tailwind-variants';

export type AvatarSize = 'lg' | 'md' | 'sm';

const avatar = tv({
  base: 'inline-flex shrink-0 items-center justify-center box-border overflow-hidden rounded-[50%]',
  variants: {
    size: {
      lg: 'size-20 text-[32px]',
      md: 'size-10 text-base',
      sm: 'size-[30px] text-xs',
    },
    photo: {
      true: 'bg-general-white',
      false: 'bg-subjects-base text-general-black font-card font-medium leading-none',
    },
  },
  defaultVariants: { size: 'md', photo: false },
});

type RootProps = ComponentProps<typeof AvatarPrimitive.Root> & {
  size?: AvatarSize;
};

const AvatarRoot = forwardRef<HTMLSpanElement, RootProps>(function AvatarRoot(
  { size = 'md', className, ...rest },
  ref,
) {
  return (
    <AvatarPrimitive.Root
      ref={ref}
      className={(state) =>
        avatar({
          size,
          photo: state.imageLoadingStatus === 'loaded',
          className: typeof className === 'function' ? className(state) : className,
        })
      }
      {...rest}
    />
  );
});

const AvatarImage = forwardRef<HTMLImageElement, ComponentProps<typeof AvatarPrimitive.Image>>(
  function AvatarImage({ className, ...rest }, ref) {
    return (
      <AvatarPrimitive.Image
        ref={ref}
        className={['block size-full object-cover', className].filter(Boolean).join(' ')}
        {...rest}
      />
    );
  },
);

const AvatarFallback = forwardRef<HTMLSpanElement, ComponentProps<typeof AvatarPrimitive.Fallback>>(
  function AvatarFallback(props, ref) {
    return <AvatarPrimitive.Fallback ref={ref} {...props} />;
  },
);

export const Avatar = Object.assign(AvatarRoot, {
  Image: AvatarImage,
  Fallback: AvatarFallback,
});
