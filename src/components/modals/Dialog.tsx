import {
  createContext,
  forwardRef,
  useContext,
  useEffect,
  useRef,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { clsx } from 'clsx';

import { BaseButton } from '../buttons/BaseButton';
import { IconButton } from '../icon-buttons/IconButton';
import CloseIcon from '../../icons/Close';

import styles from './Dialog.module.scss';

export type DialogVariant = 'base' | 'onboarding';
export type DialogMaxWidth = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
export type DialogButtonVariant = 'confirm' | 'cancel' | 'skip';
export type DialogButtonSize = 'lg' | 'md' | 'sm';

const FOCUSABLE = [
  'button:not([disabled])',
  'a[href]',
  'input:not([disabled])',
  'textarea:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

type DialogContextValue = {
  variant: DialogVariant;
  onClose: () => void;
};

const DialogContext = createContext<DialogContextValue>({
  variant: 'base',
  onClose: () => undefined,
});

function focusable(root: HTMLElement) {
  return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (node) => !node.hasAttribute('disabled') && node.tabIndex >= 0,
  );
}

function CloseButton() {
  const { onClose, variant } = useContext(DialogContext);

  return (
    <IconButton
      className={styles.closeCorner}
      size={variant === 'onboarding' ? 'md' : 'xs'}
      variant="outline"
      color="black"
      icon={<CloseIcon />}
      aria-label="Закрыть"
      onClick={onClose}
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
  const restoreRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    restoreRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    panelRef.current?.focus();
    return () => {
      restoreRef.current?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (!closeOnEscape) return;
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;
      const panel = panelRef.current;
      if (!panel) return;
      const nodes = focusable(panel);
      if (nodes.length === 0) {
        event.preventDefault();
        panel.focus();
        return;
      }
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || active === panel || !panel.contains(active))) {
        event.preventDefault();
        last.focus();
        return;
      }
      if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, closeOnEscape, onClose]);

  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <DialogContext.Provider value={{ variant, onClose }}>
      <div className={styles.layer}>
        <button
          type="button"
          className={styles.backdrop}
          aria-label="Подложка"
          tabIndex={-1}
          onClick={() => {
            if (closeOnBackdropClick) onClose();
          }}
        />
        <div
          ref={panelRef}
          className={clsx(styles.panel, styles[variant], styles[`width-${maxWidth}`], className)}
          role="dialog"
          aria-modal="true"
          tabIndex={-1}
          onClick={(event) => event.stopPropagation()}
          onMouseDown={(event) => event.stopPropagation()}
        >
          {showCloseIcon ? <CloseButton /> : null}
          {children}
        </div>
      </div>
    </DialogContext.Provider>,
    document.body,
  );
}

export const Dialog = Object.assign(DialogRoot, {
  Body: DialogBody,
  BodyRow: DialogBodyRow,
  Footer: DialogFooter,
  Button: DialogButton,
});
