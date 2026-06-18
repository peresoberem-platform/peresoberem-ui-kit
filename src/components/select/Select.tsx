import type { ReactElement } from 'react';
import { cloneElement, isValidElement, useCallback, useEffect, useId, useRef, useState } from 'react';

import { Dropdown, type DropdownItem, type DropdownVariant } from './Dropdown';

import styles from './Select.module.css';

type TriggerProps = {
  onClick?: (event: React.MouseEvent) => void;
  'aria-expanded'?: boolean;
  'aria-haspopup'?: 'menu' | boolean;
  'aria-controls'?: string;
};

export type SelectProps = {
  variant?: DropdownVariant;
  items: DropdownItem[];
  children: ReactElement<TriggerProps>;
  className?: string;
  panelClassName?: string;
  onOpenChange?: (open: boolean) => void;
};

/**
 * Обёртка-триггер для {@link Dropdown}: открытие по клику, закрытие по Escape и клику снаружи.
 */
export const Select = ({
  variant = 'full',
  items,
  children,
  className,
  panelClassName,
  onOpenChange,
}: SelectProps) => {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  const setOpenState = useCallback(
    (next: boolean | ((prev: boolean) => boolean)) => {
      setOpen((prev) => {
        const resolved = typeof next === 'function' ? next(prev) : next;
        onOpenChange?.(resolved);
        return resolved;
      });
    },
    [onOpenChange],
  );

  const close = useCallback(() => setOpenState(false), [setOpenState]);
  const toggle = useCallback(() => setOpenState((value) => !value), [setOpenState]);

  useEffect(() => {
    if (!open) {
      return;
    }

    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current?.contains(event.target as Node)) {
        return;
      }
      close();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close();
      }
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, close]);

  const resolvedItems = items.map((item) => ({
    ...item,
    onClick: () => {
      item.onClick?.();
      close();
    },
  }));

  const trigger = isValidElement(children)
    ? cloneElement(children, {
        onClick: (event: React.MouseEvent) => {
          children.props.onClick?.(event);
          if (!event.defaultPrevented) {
            toggle();
          }
        },
        'aria-expanded': open,
        'aria-haspopup': 'menu',
        'aria-controls': open ? panelId : undefined,
      })
    : children;

  return (
    <div ref={rootRef} className={[styles.root, className].filter(Boolean).join(' ')}>
      {trigger}
      {open && (
        <Dropdown
          id={panelId}
          variant={variant}
          items={resolvedItems}
          className={[styles.panel, panelClassName].filter(Boolean).join(' ')}
        />
      )}
    </div>
  );
};
