import { Avatar as AvatarPrimitive } from '@base-ui/react/avatar';
import { forwardRef, type ComponentProps } from 'react';
import { tv } from '../../styles/tv';

export type AvatarSize = 'lg' | 'md' | 'sm';

const avatar = tv({
  base: 'inline-flex shrink-0 items-center justify-center box-border overflow-hidden rounded-[50%]',
  variants: {
    size: {
      lg: 'size-16 text-[32px]',
      md: 'size-8 text-[16px]',
      sm: 'size-[30px] text-[12px]',
    },
    photo: {
      true: 'bg-general-white',
      false: 'bg-subjects-base text-general-black font-sans font-medium leading-none',
    },
  },
  defaultVariants: { size: 'md', photo: false },
});

const DICEBEAR = 'https://api.dicebear.com/10.x/rings/svg?seed=';

function nameSeed(name: string) {
  let hash = 2166136261;
  for (let index = 0; index < name.length; index += 1) {
    const code = name.charCodeAt(index);
    hash ^= code & 0xff;
    hash = Math.imul(hash, 16777619);
    hash ^= (code >>> 8) & 0xff;
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

function avatarImageSrc(name: string, src?: string) {
  if (src) return src;
  return `${DICEBEAR}${nameSeed(name)}`;
}

function wordInitial(word: string) {
  const letter = word.match(/\p{L}/u)?.[0];
  return letter ? letter.toLocaleUpperCase('ru') : '';
}

function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(wordInitial)
    .join('');
}

type AvatarProps = Omit<ComponentProps<typeof AvatarPrimitive.Root>, 'children'> & {
  name: string;
  src?: string;
  size?: AvatarSize;
};

export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(function Avatar(
  { name, src, size = 'md', className, ...rest },
  ref,
) {
  const imageSrc = avatarImageSrc(name, src);
  const letters = initials(name);

  return (
    <AvatarPrimitive.Root
      ref={ref}
      aria-label={name}
      className={(state) =>
        avatar({
          size,
          photo: state.imageLoadingStatus === 'loaded',
          className: typeof className === 'function' ? className(state) : className,
        })
      }
      {...rest}
    >
      <AvatarPrimitive.Image alt={name} className="block size-full object-cover" src={imageSrc} />
      <AvatarPrimitive.Fallback>{letters}</AvatarPrimitive.Fallback>
    </AvatarPrimitive.Root>
  );
});
