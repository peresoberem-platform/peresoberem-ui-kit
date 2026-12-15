import { Dialog as DialogPrimitive } from '@base-ui/react/dialog';
import {
  createContext,
  forwardRef,
  useContext,
  useLayoutEffect,
  useRef,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { tv } from 'tailwind-variants';

import { BaseButton } from '../buttons/BaseButton';
import { IconButton } from '../icon-buttons/IconButton';
import CloseIcon from '../../icons/Close';
import { buttonPress, buttonText } from '../../styles/button';

export type DialogVariant = 'base' | 'onboarding';
export type DialogMaxWidth = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
export type DialogButtonVariant = 'confirm' | 'cancel' | 'skip';
export type DialogButtonSize = 'lg' | 'md' | 'sm';

type DialogContextValue = {
  variant: DialogVariant;
  onClose: () => void;
};

const DialogContext = createContext<DialogContextValue>({
  variant: 'base',
  onClose: () => undefined,
});

const layer = tv({
  base: 'fixed inset-0 z-[1000] flex items-center justify-center',
});

const backdrop = tv({
  base: 'absolute inset-0 m-0 border-0 bg-general-black-25 p-0 cursor-pointer',
});

const backdropControl = tv({
  base: 'absolute right-0 bottom-0 size-px border-0 bg-transparent p-0',
});

const panel = tv({
  base: [
    'relative z-[1] box-border flex min-w-0 max-w-screen flex-col items-stretch gap-[var(--space-4)]',
    'font-card text-general-black focus:outline-none',
  ],
  variants: {
    variant: {
      base: 'rounded-base bg-general-white p-[var(--space-4)] shadow-[0_0_6px_var(--color-general-black-25)]',
      onboarding: 'rounded-large bg-general-yellow px-10 pt-[60px] pb-[var(--space-4)] shadow-[0_0_12px_var(--color-general-black-25)]',
    },
    maxWidth: {
      xs: 'w-[min(160px,100vw)]',
      sm: 'w-[min(260px,100vw)]',
      md: 'w-[min(340px,100vw)]',
      lg: 'w-[min(440px,100vw)]',
      xl: 'w-[min(700px,100vw)]',
      full: 'w-screen',
    },
  },
  defaultVariants: { variant: 'base', maxWidth: 'md' },
});

const body = tv({
  base: 'flex w-full flex-col gap-[var(--space-4)]',
  variants: {
    align: {
      center: 'text-center',
      start: '',
    },
  },
  defaultVariants: { align: 'start' },
});

const footer = tv({
  base: 'flex w-full min-w-0 max-w-full flex-wrap items-center justify-center gap-[var(--space-2)]',
});

const answer = tv({
  extend: buttonText,
  base: [
    'w-fit flex-none border-[1.5px] px-[var(--space-4)] font-card leading-none whitespace-nowrap',
    'disabled:pointer-events-none disabled:cursor-not-allowed disabled:shadow-none',
  ],
  variants: {
    surface: {
      base: '',
      onboarding: '',
    },
    variant: {
      confirm: '',
      cancel: '',
      skip: '',
    },
    size: {
      lg: 'h-10 text-[length:var(--font-size-24)]',
      md: 'h-10 text-[length:var(--font-size-18)]',
      sm: 'h-[30px] px-[var(--space-3)] text-[length:var(--font-size-15)]',
    },
    disabled: {
      true: '',
      false: '',
    },
  },
  compoundVariants: [
    { surface: 'base', variant: 'confirm', disabled: false, class: [buttonPress(), 'bg-general-yellow-light text-general-black'] },
    { surface: 'base', variant: 'cancel', disabled: false, class: [buttonPress(), 'bg-general-grey-light text-general-black'] },
    { surface: 'base', variant: 'skip', disabled: false, class: [buttonPress(), 'bg-general-blue-light text-general-black'] },
    { surface: 'base', disabled: true, class: 'border-general-grey bg-transparent text-general-grey' },
    { surface: 'onboarding', variant: 'confirm', disabled: false, class: [buttonPress(), 'bg-general-white text-general-black'] },
    { surface: 'onboarding', variant: 'cancel', disabled: false, class: [buttonPress({ shadow: 'onDark' }), 'bg-general-black text-general-white'] },
    { surface: 'onboarding', variant: 'skip', disabled: false, class: [buttonPress({ shadow: 'onGrey' }), 'bg-general-grey text-general-white'] },
    { surface: 'onboarding', disabled: true, class: 'border-general-white bg-transparent text-general-white' },
  ],
  defaultVariants: { surface: 'base', variant: 'confirm', size: 'md', disabled: false },
});

function CloseButton() {
  const { variant } = useContext(DialogContext);

  return (
    <DialogPrimitive.Close
      render={
        <IconButton
          className="absolute top-0 right-0"
          size={variant === 'onboarding' ? 'md' : 'xs'}
          variant="outline"
          color="black"
          icon={<CloseIcon />}
          aria-label="Закрыть"
        />
      }
    />
  );
}

export type DialogBodyProps = HTMLAttributes<HTMLDivElement>;

export function DialogBody({ children, className, ...rest }: DialogBodyProps) {
  const { variant } = useContext(DialogContext);
  return (
    <div className={body({ align: variant === 'base' ? 'center' : 'start', className })} {...rest}>
      {children}
    </div>
  );
}

export type DialogBodyRowProps = HTMLAttributes<HTMLDivElement>;

export function DialogBodyRow({ children, className, ...rest }: DialogBodyRowProps) {
  return (
    <div className={tv({ base: 'w-full' })({ className })} {...rest}>
      {children}
    </div>
  );
}

export type DialogFooterProps = HTMLAttributes<HTMLDivElement>;

export function DialogFooter({ children, className, ...rest }: DialogFooterProps) {
  return (
    <div className={footer({ className })} {...rest}>
      {children}
    </div>
  );
}

export interface DialogButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  variant?: DialogButtonVariant;
  size?: DialogButtonSize;
  children: ReactNode;
}

export const DialogButton = forwardRef<HTMLButtonElement, DialogButtonProps>(function DialogButton(
  { variant = 'confirm', size = 'md', children, className, disabled, ...rest },
  ref,
) {
  const { variant: surface } = useContext(DialogContext);

  return (
    <BaseButton
      ref={ref}
      className={answer({ surface, variant, size, disabled: Boolean(disabled), className })}
      disabled={disabled}
      {...rest}
    >
      {children}
    </BaseButton>
  );
});

export type DialogProps = {
  isOpen: boolean;
  onClose: () => void;
  closeOnEscape?: boolean;
  closeOnBackdropClick?: boolean;
  showCloseIcon?: boolean;
  maxWidth?: DialogMaxWidth;
  variant?: DialogVariant;
  children?: ReactNode;
  className?: string;
};

function DialogRoot({
  isOpen,
  onClose,
  closeOnEscape = true,
  closeOnBackdropClick = true,
  showCloseIcon = false,
  maxWidth = 'md',
  variant = 'base',
  children,
  className,
}: DialogProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!isOpen) return;
    const panel = panelRef.current;
    if (!panel) return;
    if (panel.contains(document.activeElement)) return;
    panel.focus();
  }, [isOpen]);

  return (
    <DialogPrimitive.Root
      open={isOpen}
      disablePointerDismissal={!closeOnBackdropClick}
      onOpenChange={(open, details) => {
        if (open) return;
        if (details.reason === 'escape-key' && !closeOnEscape) {
          details.cancel();
          return;
        }
        if (details.reason === 'outside-press' && !closeOnBackdropClick) {
          details.cancel();
          return;
        }
        onClose();
      }}
    >
      <DialogContext.Provider value={{ variant, onClose }}>
        <DialogPrimitive.Portal>
          <div className={layer()}>
            <DialogPrimitive.Backdrop className={backdrop()} />
            <DialogPrimitive.Popup
              ref={panelRef}
              className={panel({ variant, maxWidth, className })}
            >
              {showCloseIcon ? <CloseButton /> : null}
              {children}
              <button
                type="button"
                className={backdropControl()}
                aria-label="Подложка"
                tabIndex={-1}
                onClick={() => {
                  if (closeOnBackdropClick) onClose();
                }}
              />
            </DialogPrimitive.Popup>
          </div>
        </DialogPrimitive.Portal>
      </DialogContext.Provider>
    </DialogPrimitive.Root>
  );
}

export const Dialog = Object.assign(DialogRoot, {
  Body: DialogBody,
  BodyRow: DialogBodyRow,
  Footer: DialogFooter,
  Button: DialogButton,
});
