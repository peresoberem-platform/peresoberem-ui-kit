import { Dialog as DialogPrimitive } from '@base-ui/react/dialog';
import {
  createContext,
  useContext,
  useLayoutEffect,
  useRef,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { tv } from '../../styles/tv';

import { IconButton } from '../Inputs/IconButton';
import CloseIcon from '../../icons/Close';

export type DialogVariant = 'base' | 'onboarding';
export type DialogMaxWidth = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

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
    'relative z-[1] box-border flex min-w-0 max-w-screen flex-col items-stretch gap-4',
    'font-sans text-general-black focus:outline-none',
  ],
  variants: {
    variant: {
      base: 'rounded-base bg-general-white p-4 shadow-[0_0_6px_var(--color-general-black-25)]',
      onboarding: 'rounded-large bg-general-yellow px-8 pt-[60px] pb-4 shadow-[0_0_12px_var(--color-general-black-25)]',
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
  base: 'flex w-full flex-col gap-4',
  variants: {
    align: {
      center: 'text-center',
      start: '',
    },
  },
  defaultVariants: { align: 'start' },
});

const footer = tv({
  base: 'flex w-full min-w-0 max-w-full flex-wrap items-center justify-center gap-2',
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
});
