import { Tabs as Base } from '@base-ui/react/tabs';
import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import { tv } from '../../styles/tv';

const styles = tv({
  slots: {
    header: 'flex items-start gap-2',
    list: 'flex flex-1 min-w-0 gap-2 overflow-x-auto',
    tab: [
      'inline-flex h-6 shrink-0 items-center whitespace-nowrap px-2 py-0 rounded-base border-0',
      'font-sans text-18 leading-none italic text-general-black cursor-pointer',
      'bg-general-yellow-light hover:bg-[#ffecbd] data-active:bg-general-yellow',
      'focus-visible:outline-2 focus-visible:-outline-offset-2 data-disabled:cursor-not-allowed data-disabled:opacity-50',
    ],
    actions: 'flex shrink-0 items-center gap-2',
  },
})();

const Header = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<'div'>>(function Header({ className, ...props }, ref) {
  return <div {...props} ref={ref} className={styles.header({ className })} />;
});

const Actions = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<'div'>>(function Actions({ className, ...props }, ref) {
  return <div {...props} ref={ref} className={styles.actions({ className })} />;
});

const List = forwardRef<HTMLDivElement, Base.List.Props>(function List({ className, ...props }, ref) {
  return <Base.List {...props} ref={ref} className={state => styles.list({
    className: typeof className === 'function' ? className(state) : className,
  })} />;
});

const Tab = forwardRef<HTMLElement, Base.Tab.Props>(function Tab({ className, ...props }, ref) {
  return <Base.Tab {...props} ref={ref} className={state => styles.tab({
    className: typeof className === 'function' ? className(state) : className,
  })} />;
});

export const Tabs = { Root: Base.Root, Header, List, Tab, Actions, Panel: Base.Panel };
