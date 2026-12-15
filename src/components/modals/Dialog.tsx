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
import { clsx } from 'clsx';

import { BaseButton } from '../buttons/BaseButton';
import { IconButton } from '../icon-buttons/IconButton';
import CloseIcon from '../../icons/Close';

import styles from './Dialog.module.scss';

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

function CloseButton() {
  const { variant } = useContext(DialogContext);

  return (
    <DialogPrimitive.Close
      render={
        <IconButton
          className={styles.closeCorner}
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
  return (
    <div className={clsx(styles.body, className)} {...rest}>
      {children}
    </div>
  );
}

export type DialogBodyRowProps = HTMLAttributes<HTMLDivElement>;

export function DialogBodyRow({ children, className, ...rest }: DialogBodyRowProps) {
  return (
    <div className={clsx(styles.row, className)} {...rest}>
      {children}
    </div>
  );
}

export type DialogFooterProps = HTMLAttributes<HTMLDivElement>;

export function DialogFooter({ children, className, ...rest }: DialogFooterProps) {
  return (
    <div className={clsx(styles.footer, className)} {...rest}>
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
  const palette = disabled ? `${surface}-disabled` : `${surface}-${variant}`;

  return (
    <BaseButton
      ref={ref}
      className={clsx(styles.answer, styles[`answer-${size}`], styles[palette], className)}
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
          <div className={styles.layer}>
            <DialogPrimitive.Backdrop className={styles.backdrop} />
            <DialogPrimitive.Popup
              ref={panelRef}
              className={clsx(styles.panel, styles[variant], styles[`width-${maxWidth}`], className)}
            >
              {showCloseIcon ? <CloseButton /> : null}
              {children}
              <button
                type="button"
                className={styles.backdropControl}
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
