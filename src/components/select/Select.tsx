import type { ReactElement, ReactNode } from 'react';
import { clsx } from 'clsx';
import { cloneElement, isValidElement, useCallback, useEffect, useId, useRef, useState } from 'react';

import { Dropdown, type DropdownItem, type DropdownVariant } from './Dropdown';

import styles from './Select.module.scss';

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
  /** Подчёркивать подписи пунктов (по умолчанию да) */
  underlineLabels?: boolean;
  /** Render-prop для нижней строки бургер-меню: логотип + кнопка закрытия */
  renderFooter?: (close: () => void) => ReactNode;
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
  underlineLabels,
  renderFooter,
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

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, close]);

  // Для не-бургер вариантов — закрытие по клику снаружи
  useEffect(() => {
    if (!open || variant === 'burger') {
      return;
    }

    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current?.contains(event.target as Node)) {
        return;
      }
      close();
    };

    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open, close, variant]);

  const wrapItems = (list: typeof items): typeof items =>
    list.map((item) => ({
      ...item,
      items: item.items ? wrapItems(item.items) : undefined,
      onClick: item.items?.length
        ? item.onClick
        : () => { item.onClick?.(); close(); },
    }));

  const resolvedItems = wrapItems(items);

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

  const panelClass = clsx(styles.panel, variant === 'burger' && styles.panelBurger, panelClassName);

  return (
    <div ref={rootRef} className={clsx(styles.root, className)}>
      {trigger}
      {open && (
        <Dropdown
          id={panelId}
          variant={variant}
          items={resolvedItems}
          footer={renderFooter?.(close)}
          underlineLabels={underlineLabels}
          className={panelClass}
        />
      )}
    </div>
  );
};
