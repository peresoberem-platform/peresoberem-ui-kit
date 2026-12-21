import { tv } from './tv';

export const buttonReset = tv({
  base: [
    'box-border inline-flex items-center justify-center m-0 p-0 border-none bg-transparent',
    'cursor-pointer transition-[box-shadow] duration-150 ease-in-out',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-general-emerald',
  ],
});

export const buttonText = tv({
  extend: buttonReset,
  base: 'border border-transparent rounded-base font-medium uppercase',
});

export const buttonIcon = tv({
  extend: buttonReset,
  base: 'rounded-full',
  variants: {
    size: {
      20: 'size-4 min-w-4 min-h-4',
      30: 'size-[30px] min-w-[30px] min-h-[30px]',
      40: 'size-8 min-w-8 min-h-8',
    },
  },
  defaultVariants: { size: 30 },
});

export const buttonGlyph = tv({
  base: 'inline-flex items-center justify-center leading-none',
});

export const buttonPress = tv({
  base: 'hover:enabled:shadow-press',
  variants: {
    shadow: {
      press: 'hover:enabled:shadow-press',
      strong: 'hover:enabled:shadow-press-strong',
      onDark: 'hover:enabled:shadow-press-on-dark',
      onGrey: 'hover:enabled:shadow-press-on-grey',
    },
  },
  defaultVariants: { shadow: 'press' },
});

export const buttonDisabledOutline = tv({
  base: [
    'disabled:pointer-events-none disabled:border-general-grey disabled:bg-transparent',
    'disabled:shadow-none disabled:text-general-grey disabled:cursor-not-allowed',
  ],
});

export const buttonDisabledFade = tv({
  base: 'disabled:cursor-not-allowed disabled:opacity-[0.45]',
});

export const textButton = tv({
  extend: buttonReset,
  base: [
    buttonPress(),
    'disabled:cursor-not-allowed disabled:shadow-none',
    'gap-1 min-w-[64px] px-4 border-[1.5px] border-transparent',
    'font-sans leading-none whitespace-nowrap',
  ],
  variants: {
    size: {
      xl: 'h-8 text-18',
      lg: 'h-[30px] text-18',
      md: 'h-[30px] text-15',
      sm: 'h-[25px] text-15',
      xs: 'h-4 text-15',
    },
    fixedSize: {
      true: '',
      false: '',
    },
    fullWidth: {
      true: 'w-full',
      false: '',
    },
    leadingIcon: {
      true: 'pl-0',
      false: '',
    },
    trailingIcon: {
      true: 'pr-0',
      false: '',
    },
    weight: {
      light: 'font-light',
      normal: 'font-normal',
      medium: 'font-medium',
      large: 'font-large',
    },
    uppercase: {
      true: 'uppercase',
      false: 'normal-case',
    },
  },
  compoundVariants: [
    { size: 'lg', fixedSize: true, fullWidth: false, class: 'w-[120px]' },
    { size: 'md', fixedSize: true, fullWidth: false, class: 'w-[120px]' },
    { size: 'sm', fixedSize: true, fullWidth: false, class: 'w-[120px]' },
    { size: 'xs', fixedSize: true, fullWidth: false, class: 'w-[120px]' },
    { size: 'xl', fixedSize: true, fullWidth: false, class: 'w-[180px]' },
  ],
  defaultVariants: {
    size: 'md',
    fixedSize: false,
    fullWidth: false,
    weight: 'normal',
    uppercase: false,
  },
});
