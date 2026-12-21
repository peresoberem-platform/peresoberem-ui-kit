import { tv } from '../../styles/tv';

import { buttonReset } from '../../styles/button';

export const menuHost = tv({
  base: 'relative w-full',
  variants: {
    mobile: {
      true: 'min-h-dvh',
      false: '',
    },
  },
  defaultVariants: { mobile: false },
});

export const menuRoot = tv({
  base: 'relative box-border flex w-full flex-col transition-transform duration-300 ease-in-out',
  variants: {
    color: {
      emerald: 'bg-general-emerald',
      white: 'bg-general-white',
    },
    placement: {
      top: '',
      bottom: 'fixed inset-x-0 bottom-0 z-10 bg-transparent',
    },
    collapsed: {
      true: 'pointer-events-none',
      false: '',
    },
  },
  compoundVariants: [
    { collapsed: true, placement: 'top', class: '-translate-y-full' },
    { collapsed: true, placement: 'bottom', class: 'translate-y-full' },
  ],
  defaultVariants: { color: 'emerald', placement: 'top', collapsed: false },
});

export const menuRestore = tv({
  base: 'z-20 transition-opacity duration-300 ease-in-out',
  variants: {
    placement: {
      top: 'absolute top-[5px] right-4',
      bottom: 'fixed right-4 bottom-[5px]',
    },
    shown: {
      true: 'opacity-100',
      false: 'pointer-events-none opacity-0',
    },
  },
  defaultVariants: { placement: 'top', shown: false },
});

export const menuBar = tv({
  base: 'box-border flex h-[50px] w-full items-center overflow-visible',
  variants: {
    view: {
      full: 'gap-1 py-1 pr-4 pl-0',
      short: 'gap-1 px-4 py-1',
      mobile: 'relative z-[1] justify-between px-4 py-1 shadow-[0_-8px_4px_var(--color-general-black-25)]',
    },
    color: {
      emerald: '',
      white: '',
    },
  },
  compoundVariants: [
    { view: 'mobile', color: 'emerald', class: 'bg-general-emerald' },
    { view: 'mobile', color: 'white', class: 'bg-general-white' },
  ],
  defaultVariants: { view: 'full', color: 'emerald' },
});

export const menuSheet = tv({
  base: 'box-border flex max-h-[380px] w-full max-w-full flex-col overflow-x-visible overflow-y-auto rounded-t-large pt-4 pb-6 transition-transform duration-300 ease-in-out',
  variants: {
    color: {
      emerald: 'bg-general-emerald',
      white: 'bg-general-white',
    },
    shown: {
      true: 'translate-y-0',
      false: 'translate-y-full',
    },
  },
  defaultVariants: { color: 'emerald', shown: false },
});

export const menuListReset = tv({ base: 'contents list-none' });

export const menuSlideClip = tv({
  base: 'overflow-hidden',
});

export const menuSpacer = tv({ base: 'min-w-0 shrink' });

export const menuBrand = tv({
  base: 'inline-flex h-8 shrink-0 items-center',
  variants: {
    short: {
      true: 'size-8 min-w-8 justify-center',
      false: 'w-[260px] min-w-[260px] justify-center',
    },
    pad: {
      true: 'pr-1',
      false: '',
    },
  },
  defaultVariants: { pad: false },
});

export const menuMark = tv({
  base: 'inline-flex size-8 text-[40px] [&_img]:block [&_img]:size-full [&_span]:size-full [&_svg]:block [&_svg]:size-full',
});

export const menuWordmark = tv({
  base: 'inline-flex h-[24.55px] w-[140.078px] [&_img]:block [&_img]:size-full [&_span]:size-full [&_svg]:block [&_svg]:size-full',
});

export const menuRow = tv({
  base: 'mx-1 flex items-center',
  variants: {
    compact: {
      true: 'min-w-0 flex-1 gap-2 overflow-hidden',
      false: 'min-w-0 flex-1 overflow-visible',
    },
  },
  defaultVariants: { compact: false },
});

export const menuItems = tv({
  base: 'flex',
  variants: {
    direction: {
      row: 'w-max min-w-full flex-row items-center gap-4',
      column: 'w-full flex-col gap-1',
    },
  },
  defaultVariants: { direction: 'row' },
});

export const menuScroll = tv({
  base: 'min-w-0 w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
});

export const menuExpanded = tv({
  base: 'w-[600px] max-w-[600px] min-w-[600px] shrink-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
});

export const menuEllipsis = tv({
  extend: buttonReset,
  base: 'font-sans text-18 font-light leading-none underline decoration-from-font',
  variants: {
    color: {
      emerald: 'text-general-white',
      white: 'text-general-emerald',
    },
  },
});

export const menuItem = tv({
  base: 'relative inline-flex list-none items-center',
  variants: {
    sheet: {
      true: 'flex w-full flex-col items-stretch',
      false: '',
    },
  },
});

export const menuItemControl = tv({
  extend: buttonReset,
  base: [
    'items-center gap-1 font-sans text-18 font-light leading-none',
    'whitespace-nowrap underline decoration-from-font',
    'group',
  ],
  variants: {
    ink: {
      white: 'text-general-white',
      emerald: 'text-general-emerald',
    },
    sheet: {
      true: 'h-8 w-full justify-start px-4',
      false: '',
    },
    nested: {
      true: 'h-8 rounded-small bg-general-white px-2',
      false: '',
    },
  },
});

export const menuCaret = tv({
  base: 'inline-flex size-[1em] shrink-0 items-center justify-center leading-none transition-[rotate] duration-300 ease-in-out',
  variants: {
    mobile: {
      true: 'group-aria-expanded:rotate-90',
      false: '',
    },
  },
  defaultVariants: { mobile: false },
});

export const menuList = tv({
  base: 'z-[2] box-border flex max-w-full flex-col gap-1 p-2',
  variants: {
    color: {
      emerald: 'rounded-base bg-general-emerald',
      white: 'rounded-none bg-general-white shadow-[0_0_0_1px_var(--color-general-grey-light)]',
    },
    bottom: {
      true: '',
      false: '',
    },
  },
  compoundVariants: [
    {
      bottom: true,
      class: 'mt-1 w-full max-w-full gap-1 rounded-none bg-general-grey-light px-4 py-2 shadow-none',
    },
  ],
});

export const menuPopup = tv({
  base: 'z-[2]',
});

export const menuActions = tv({
  base: 'inline-flex shrink-0 items-center gap-1',
});

export const menuAccount = tv({ base: 'relative inline-flex' });

export const menuAccountControl = tv({
  extend: buttonReset,
  base: 'size-8 overflow-hidden rounded-[50%]',
});

export const menuAccountPanel = tv({
  base: 'absolute top-[calc(100%+5px)] right-0 z-[2] box-border flex w-[160px] flex-col gap-1 rounded-base p-2',
  variants: {
    color: {
      emerald: 'bg-general-emerald',
      white: 'bg-general-white shadow-[0_0_0_1px_var(--color-general-grey-light)]',
    },
  },
});

export const menuAccountRow = tv({
  base: 'flex flex-row justify-center gap-2 rounded-t-base px-4 pt-2 pb-4 transition-transform duration-300 ease-in-out',
  variants: {
    color: {
      emerald: 'bg-general-emerald',
      white: 'bg-general-white',
    },
    shown: {
      true: 'translate-y-0',
      false: 'translate-y-full',
    },
  },
  defaultVariants: { color: 'emerald', shown: false },
});

export const menuAccountItem = tv({
  extend: buttonReset,
  base: 'gap-1 font-sans no-underline',
  variants: {
    color: {
      emerald: 'text-general-white',
      white: 'text-general-emerald',
    },
    mobile: {
      true: 'h-[30px] px-1 text-15',
      false: 'min-h-8 w-full justify-start text-18',
    },
  },
});

export const menuAccountIcon = tv({
  base: 'inline-flex items-center justify-center',
  variants: {
    mobile: {
      true: 'size-4 text-[20px]',
      false: 'size-8 text-[40px]',
    },
  },
});
