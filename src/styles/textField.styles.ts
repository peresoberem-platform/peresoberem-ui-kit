import { tv } from './tv';

export const fieldRoot = tv({ base: 'flex min-w-0 flex-col items-start gap-2' });
export const fieldLabel = tv({
  base: 'inline-flex items-center gap-2 font-sans text-18 font-medium text-general-black',
});
export const fieldDescription = tv({
  base: 'm-0 font-sans text-15 font-light italic text-general-grey [text-box-edge:cap_alphabetic] [text-box-trim:trim-both]',
});
export const fieldError = tv({ base: 'm-0 font-sans text-15 font-medium text-general-black' });

export const textControl = tv({
  base: [
    'box-border m-0 block w-full min-w-0 rounded-base border-rule border-solid',
    'border-general-grey-light bg-general-white font-sans text-18 font-medium text-general-black',
    'px-[calc(--spacing(2)-var(--border-width))]',
    'placeholder:text-18 placeholder:italic placeholder:text-general-grey',
    'enabled:not-data-invalid:hover:border-general-yellow enabled:not-data-invalid:active:border-general-yellow enabled:not-data-invalid:focus:border-general-yellow',
    'enabled:data-invalid:border-general-vermilion',
    'focus:not-focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-general-yellow data-invalid:focus-visible:outline-general-vermilion focus-visible:[outline-offset:var(--focus-ring-offset)]',
    'disabled:cursor-not-allowed disabled:bg-general-grey-light',
    'transition-colors duration-300 ease-out motion-reduce:transition-none',
  ],
  variants: {
    control: {
      input: 'h-8 py-0 focus:text-15',
      textarea: 'resize-y py-[calc(--spacing(2)-var(--border-width))]',
    },
  },
});

export function resolveFieldClassName<State>(
  className: string | ((state: State) => string | undefined) | undefined,
  state: State,
) {
  return typeof className === 'function' ? className(state) : className;
}
