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
