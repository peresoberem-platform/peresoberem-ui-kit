import { tv } from 'tailwind-variants';

import { buttonReset } from '../../styles/button';

export const menuRoot = tv({
  base: 'relative box-border flex w-full flex-col',
  variants: {
    color: {
      emerald: 'bg-general-emerald',
      white: 'bg-general-white',
    },
    placement: {
      top: '',
      bottom: 'shadow-[0_-8px_4px_var(--color-general-black-25)]',
    },
  },
  defaultVariants: { color: 'emerald', placement: 'top' },
});

export const menuBar = tv({
  base: 'box-border flex h-[50px] w-full items-center gap-[var(--space-1)] overflow-hidden',
  variants: {
    view: {
      full: 'py-[var(--space-1)] pr-[var(--space-4)] pl-0',
      short: 'px-[var(--space-4)] py-[var(--space-1)]',
      mobile: 'px-[var(--space-4)] py-[var(--space-1)]',
    },
  },
  defaultVariants: { view: 'full' },
});

export const menuSheet = tv({
  base: 'flex max-h-[380px] flex-col gap-[var(--space-1)] overflow-y-auto bg-general-white px-[var(--space-4)] py-[var(--space-2)]',
});

export const menuListReset = tv({ base: 'contents' });

export const menuSpacer = tv({ base: 'min-w-0 flex-1' });

export const menuLogo = tv({
  base: 'inline-flex h-10 shrink-0 items-center',
  variants: {
    short: {
      true: 'w-10 min-w-10 justify-center overflow-hidden',
      false: 'w-[260px] min-w-[260px] gap-[15px]',
    },
  },
});

export const menuMark = tv({ base: 'size-10' });

export const menuWordmark = tv({
  base: 'font-card text-[length:var(--font-size-24)] leading-none font-light whitespace-nowrap',
  variants: {
    color: {
      emerald: 'text-general-white',
      white: 'text-general-emerald',
    },
  },
});

export const menuRow = tv({
  base: 'flex min-w-0 flex-1 items-center overflow-hidden',
  variants: {
    compact: {
      true: 'gap-[var(--space-2)]',
      false: '',
    },
  },
});

export const menuExpanded = tv({
  base: 'w-[600px] max-w-[600px] min-w-[600px] shrink-0 overflow-x-auto',
});

export const menuEllipsis = tv({
  extend: buttonReset,
  base: 'text-[length:var(--font-size-18)] leading-[var(--line-height-22)] no-underline',
  variants: {
    color: {
      emerald: 'text-general-white',
      white: 'text-general-emerald',
    },
  },
});

export const menuItem = tv({
  base: 'relative inline-flex items-center',
});

export const menuItemControl = tv({
  extend: buttonReset,
  base: [
    'gap-0 font-card text-[length:var(--font-size-18)] leading-[var(--line-height-22)] font-light',
    'whitespace-nowrap underline decoration-from-font',
  ],
  variants: {
    ink: {
      white: 'text-general-white',
      emerald: 'text-general-emerald',
    },
    sheet: {
      true: 'w-full justify-start bg-general-white px-[var(--space-2)] py-[var(--space-1)] text-general-emerald no-underline',
      false: '',
    },
  },
});

export const menuCaret = tv({
  base: 'inline-flex h-[10px] w-5 items-center justify-center',
});

export const menuList = tv({
  base: 'absolute top-[calc(100%+5px)] left-0 z-[2] flex flex-col gap-[var(--space-1)] rounded-base p-[var(--space-2)]',
  variants: {
    color: {
      emerald: 'bg-general-emerald',
      white: 'bg-general-white shadow-[0_0_0_1px_var(--color-general-grey-light)]',
    },
    bottom: {
      true: '',
      false: '',
    },
  },
  compoundVariants: [
    { bottom: true, class: 'static mt-[var(--space-1)] bg-general-grey-light shadow-none' },
  ],
});

export const menuActions = tv({
  base: 'inline-flex shrink-0 items-center gap-[var(--space-1)]',
});

export const menuButton = tv({
  extend: buttonReset,
  base: 'min-h-10 rounded-base px-[15px] font-card text-[16px] leading-none font-medium whitespace-nowrap',
  variants: {
    tone: {
      contrast: '',
      accent: 'bg-general-yellow text-general-emerald',
    },
    color: {
      emerald: '',
      white: '',
    },
  },
  compoundVariants: [
    { tone: 'contrast', color: 'emerald', class: 'bg-general-white text-general-emerald' },
    { tone: 'contrast', color: 'white', class: 'bg-general-emerald text-general-white' },
  ],
  defaultVariants: { tone: 'contrast', color: 'emerald' },
});

export const menuAccount = tv({ base: 'relative inline-flex' });

export const menuAccountControl = tv({
  extend: buttonReset,
  base: 'size-10 overflow-hidden rounded-[50%]',
});

export const menuAccountPanel = tv({
  base: 'absolute top-[calc(100%+5px)] right-0 z-[2] flex flex-col gap-[var(--space-1)] rounded-base bg-general-emerald p-[var(--space-2)]',
});

export const menuAccountRow = tv({
  base: 'flex flex-row gap-[var(--space-1)] bg-general-white px-[var(--space-4)] py-[var(--space-2)]',
});

export const menuAccountItem = tv({
  extend: buttonReset,
  base: 'min-h-[30px] rounded-base bg-general-white px-[var(--space-2)] font-card text-[16px] text-general-emerald',
});
