import { tv } from 'tailwind-variants';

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
      20: 'size-5 min-w-5 min-h-5',
      30: 'size-[30px] min-w-[30px] min-h-[30px]',
      40: 'size-10 min-w-10 min-h-10',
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
    buttonDisabledOutline(),
    'gap-[5px] min-w-16 px-5 border-[1.5px] border-transparent rounded-base',
    'font-card text-[15px] font-normal leading-none whitespace-nowrap normal-case',
  ],
  variants: {
    variant: {
      main: [buttonPress({ shadow: 'press' }), 'bg-general-yellow text-general-black'],
      light: [buttonPress({ shadow: 'press' }), 'bg-general-yellow-light text-general-black'],
      white: [buttonPress({ shadow: 'press' }), 'bg-general-white text-general-black'],
      black: [buttonPress({ shadow: 'onDark' }), 'bg-general-black text-general-white'],
      grey: [buttonPress({ shadow: 'onGrey' }), 'bg-general-grey text-general-white'],
    },
    size: {
      lg: 'h-10 text-[18px]',
      md: 'h-[30px]',
      sm: 'h-[30px] text-[15px]',
      xs: 'h-[25px] rounded-small text-[15px]',
    },
    fixedSize: {
      true: '',
      false: '',
    },
    fullWidth: {
      true: 'w-full',
      false: '',
    },
  },
  compoundVariants: [
    { size: 'md', fixedSize: true, fullWidth: false, class: 'w-[120px]' },
    { size: 'sm', fixedSize: true, fullWidth: false, class: 'w-[120px]' },
    { size: 'xs', fixedSize: true, fullWidth: false, class: 'w-[120px]' },
    { size: 'lg', fixedSize: true, fullWidth: false, class: 'w-[160px]' },
  ],
  defaultVariants: {
    variant: 'main',
    size: 'md',
    fixedSize: false,
    fullWidth: false,
  },
});
