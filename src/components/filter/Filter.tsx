import { useState, useRef, useEffect } from 'react';
import { clsx } from 'clsx';

import { Text } from '../typography/Text';
import { Icon } from '../../icons/Icon';

import styles from './Filter.module.scss';

export interface FilterItem {
  id: string;
  label: string;
}

export interface FilterProps {
  label: string;
  items: FilterItem[];
  value?: string[];
  onChange?: (ids: string[]) => void;
  className?: string;
}

export const Filter = ({
  label,
  items,
  value = [],
  onChange,
  className,
}: FilterProps) => {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const selectedItems = value
    .map((id) => items.find((i) => i.id === id))
    .filter((i): i is FilterItem => i != null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  const toggle = (id: string) => {
    const next = value.includes(id)
      ? value.filter((v) => v !== id)
      : [...value, id];
    onChange?.(next);
  };

  return (
    <div ref={rootRef} className={clsx(styles.root, className)}>
      <button
        type="button"
        className={styles.trigger}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <Text.PageTitles.Base as="span" className={styles.label}>
          {label}
        </Text.PageTitles.Base>

        {selectedItems.map((item) => (
          <span key={item.id} className={styles.badge}>
            <Text.PageTitles.Light as="span" className={styles.badgeText}>
              {item.label}
            </Text.PageTitles.Light>
          </span>
        ))}

        <span className={clsx(styles.arrow, open && styles.arrowOpen)} aria-hidden>
          <Icon.ArrowDown variant="full" size={[20, 10]} />
        </span>
      </button>

      {open && (
        <ul className={styles.dropdown} role="listbox" aria-multiselectable="true">
          {items.map((item) => {
            const isSelected = value.includes(item.id);
            return (
              <li key={item.id} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  className={clsx(styles.option, isSelected && styles.optionSelected)}
                  onClick={() => toggle(item.id)}
                >
                  <Text.PageTitles.Light as="span" className={styles.optionText}>
                    {item.label}
                  </Text.PageTitles.Light>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
