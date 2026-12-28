import { labelSurfaceClassName } from './surfaces/labelSurface.styles';
import { tv } from './tv';

export const fileFieldStyles = tv({
  slots: {
    root: 'relative flex w-full min-w-0 flex-col items-end gap-2 md:flex-row md:items-center',
    control: 'peer absolute inset-0 z-1 m-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed',
    name: [
      'box-border flex h-8 w-full min-w-0 items-center rounded-base bg-general-grey-light px-2 font-sans text-15 text-general-black md:flex-1',
      'peer-focus-visible:outline-2 peer-focus-visible:outline-general-yellow peer-aria-invalid:outline-2 peer-aria-invalid:outline-general-vermilion',
    ],
    button: labelSurfaceClassName({
      size: 'lg',
      color: 'yellow',
      className: 'shrink-0 bg-general-yellow text-general-black peer-disabled:bg-general-grey-light md:h-8',
    }),
  },
  variants: {
    empty: { true: { name: 'font-light text-general-grey italic' } },
  },
});
