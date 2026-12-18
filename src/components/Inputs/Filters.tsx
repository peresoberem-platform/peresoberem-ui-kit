import { Select } from '@base-ui/react/select';
import {
  Children,
  createContext,
  isValidElement,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';

import ArrowDownFullIcon from '../../icons/ArrowDownFull';
import CloseIcon from '../../icons/Close';
import { tv } from '../../styles/tv';

export type FiltersValue = Record<string, string[]>;

const narrowQuery = '(max-width: 767px)';

type FiltersContextValue = {
  value: FiltersValue;
  collapsed: boolean;
  setGroup: (name: string, ids: string[]) => void;
  register: (name: string) => void;
  unregister: (name: string) => void;
  openName: string | null;
  setOpenName: (name: string | null) => void;
  clear: () => void;
  hasSelection: boolean;
};

const FiltersContext = createContext<FiltersContextValue | null>(null);

function useFilters() {
  const value = useContext(FiltersContext);
  if (!value) {
    throw new Error('Filters parts must be used inside Filters');
  }
  return value;
}

const row = tv({
  base: 'inline-flex items-start gap-2',
});

const trigger = tv({
  base: [
    'inline-flex h-[20px] cursor-pointer items-center gap-[5px] rounded-base border-0',
    'bg-general-grey-light py-0 pr-[5px] pl-[10px] font-sans text-15 leading-[18px] font-normal text-general-black italic',
    'hover:shadow-[inset_0_1px_2px_var(--color-general-black-25)]',
  ],
});

const badges = tv({
  base: 'inline-flex items-center gap-[2px]',
});

const badge = tv({
  base: 'inline-flex h-[20px] shrink-0 items-center justify-center rounded-base bg-general-black px-[10px] font-normal text-15 leading-[18px] text-general-white italic',
  variants: {
    count: {
      true: 'size-[20px] rounded-full px-0',
    },
  },
});

const ink = tv({
  base: 'translate-y-[1.5px]',
});

const icon = tv({
  base: 'inline-flex size-[20px] shrink-0 items-center justify-center text-[20px] text-general-black',
});

const popup = tv({
  base: [
    'z-[100] flex flex-col items-start gap-[5px] rounded-base bg-general-white p-[10px]',
    'font-sans text-15 leading-[18px] font-light text-general-black italic',
    'shadow-[0_0_4px_0_var(--color-general-black-25)] outline-none',
  ],
});

const item = tv({
  base: [
    'flex h-[20px] cursor-pointer items-center rounded-base border-0 bg-transparent px-[10px] text-start font-light italic outline-none',
    'data-[highlighted]:bg-general-grey-light',
    'data-[selected]:bg-general-black data-[selected]:font-normal data-[selected]:text-general-white',
    'data-[selected]:data-[highlighted]:bg-general-black',
  ],
});

const clearButton = tv({
  base: [
    'inline-flex h-[20px] cursor-pointer items-center gap-[5px] rounded-base border-0',
    'bg-general-grey-light py-0 pr-[5px] pl-[10px] font-sans text-15 leading-[18px] font-normal text-general-black italic',
    'hover:shadow-[inset_0_1px_2px_var(--color-general-black-25)]',
  ],
});

export type FiltersProps = {
  value?: FiltersValue;
  defaultValue?: FiltersValue;
  onValueChange?: (value: FiltersValue) => void;
  collapse?: boolean;
  children?: ReactNode;
  className?: string;
};

function FiltersRoot({
  value,
  defaultValue,
  onValueChange,
  collapse = false,
  children,
  className,
}: FiltersProps) {
  const [uncontrolled, setUncontrolled] = useState<FiltersValue>(defaultValue ?? {});
  const current = value ?? uncontrolled;
  const currentRef = useRef(current);
  currentRef.current = current;
  const onValueChangeRef = useRef(onValueChange);
  onValueChangeRef.current = onValueChange;
  const valuePropRef = useRef(value);
  valuePropRef.current = value;

  const namesRef = useRef(new Set<string>());
  const [namesVersion, setNamesVersion] = useState(0);
  const [openName, setOpenName] = useState<string | null>(null);
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    if (!collapse) return;
    const query = window.matchMedia(narrowQuery);
    const update = () => setNarrow(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, [collapse]);

  const publish = useCallback((next: FiltersValue) => {
    if (valuePropRef.current === undefined) setUncontrolled(next);
    onValueChangeRef.current?.(next);
  }, []);

  const register = useCallback((name: string) => {
    if (namesRef.current.has(name)) return;
    namesRef.current.add(name);
    setNamesVersion((version) => version + 1);
  }, []);

  const unregister = useCallback((name: string) => {
    namesRef.current.delete(name);
    setNamesVersion((version) => version + 1);
  }, []);

  const setGroup = useCallback(
    (name: string, ids: string[]) => {
      publish({ ...currentRef.current, [name]: ids });
    },
    [publish],
  );

  const clear = useCallback(() => {
    const next = { ...currentRef.current };
    for (const name of namesRef.current) next[name] = [];
    publish(next);
    setOpenName(null);
  }, [publish]);

  const context: FiltersContextValue = {
    value: current,
    collapsed: collapse && narrow,
    setGroup,
    register,
    unregister,
    openName,
    setOpenName,
    clear,
    hasSelection: [...namesRef.current].some((name) => (current[name]?.length ?? 0) > 0),
  };

  void namesVersion;

  return (
    <FiltersContext.Provider value={context}>
      <div className={row({ className })}>{children}</div>
    </FiltersContext.Provider>
  );
}

export type FiltersGroupProps = {
  name: string;
  label: string;
  multiple?: boolean;
  children?: ReactNode;
};

function itemLabel(children: ReactNode, value: string) {
  const labels = new Map<string, string>();
  Children.forEach(children, (child) => {
    if (!isValidElement<{ value?: string; children?: ReactNode }>(child)) return;
    if (child.type !== FiltersItem || child.props.value == null) return;
    const text = child.props.children;
    labels.set(child.props.value, typeof text === 'string' ? text : child.props.value);
  });
  return labels.get(value) ?? value;
}

function FiltersGroup({ name, label, multiple = true, children }: FiltersGroupProps) {
  const filters = useFilters();

  useEffect(() => {
    filters.register(name);
    return () => filters.unregister(name);
  }, [filters.register, filters.unregister, name]);

  const popupRef = useRef<HTMLDivElement>(null);
  const selected = filters.value[name] ?? [];
  const open = filters.openName === name;
  const counted = filters.collapsed && selected.length > 0;
  const shown = counted ? [String(selected.length)] : selected.map((id) => itemLabel(children, id));
  const accessibleName = [label, ...shown].join(' ');

  return (
    <div ref={popupRef} className="relative">
    <Select.Root
        multiple={multiple}
        modal={false}
        value={multiple ? selected : selected[0] ?? null}
        open={open}
        onOpenChange={(nextOpen, details) => {
          if (!multiple && !nextOpen && details.reason === 'item-press') {
            filters.setOpenName(name);
            return;
          }
          filters.setOpenName(nextOpen ? name : filters.openName === name ? null : filters.openName);
        }}
        onValueChange={(next) => {
          if (multiple) {
            filters.setGroup(name, [...(next as readonly string[])]);
            return;
          }
          const id = next as string | null;
          filters.setGroup(name, !id || id === selected[0] ? [] : [id]);
        }}
      >
        <Select.Trigger className={trigger()} aria-label={accessibleName}>
          <span className={ink()}>{label}</span>
          <Select.Value>
            {() =>
              shown.length === 0 ? null : (
                <span className={badges()}>
                  {shown.map((text) => (
                    <span key={text} className={badge({ count: counted })}>
                      <span className={ink()}>{text}</span>
                    </span>
                  ))}
                </span>
              )
            }
          </Select.Value>
          <Select.Icon className={icon({ className: open ? 'rotate-180' : undefined })}>
            <ArrowDownFullIcon />
          </Select.Icon>
        </Select.Trigger>
        <Select.Portal container={popupRef}>
          <Select.Positioner sideOffset={4} align="start">
            <Select.Popup className={popup()}>{children}</Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    </div>
  );
}

export type FiltersItemProps = {
  value: string;
  children: string;
};

function FiltersItem({ value, children }: FiltersItemProps) {
  return (
    <Select.Item value={value} className={item()} label={children}>
      <span className={ink()}>{children}</span>
    </Select.Item>
  );
}

export type FiltersClearProps = {
  children: ReactNode;
};

function FiltersClear({ children }: FiltersClearProps) {
  const filters = useFilters();
  if (!filters.hasSelection) return null;
  return (
    <button type="button" className={clearButton()} onClick={filters.clear}>
      <span className={ink()}>{children}</span>
      <CloseIcon className="text-[20px]" />
    </button>
  );
}

export const Filters = Object.assign(FiltersRoot, {
  Group: FiltersGroup,
  Item: FiltersItem,
  Clear: FiltersClear,
});
