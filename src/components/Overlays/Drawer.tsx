import { Drawer as Primitive } from '@base-ui/react/drawer';
import { forwardRef } from 'react';
import { tv } from '../../styles/tv';

const popup = tv({
  base: 'box-border bg-general-white font-sans text-general-black shadow-[0_0_12px_var(--color-general-black-25)]',
});
const title = tv({ base: 'm-0 font-sans text-24 font-medium' });

const Popup = forwardRef<HTMLDivElement, Primitive.Popup.Props>(function DrawerPopup(
  { className, ...props }, ref,
) {
  return <Primitive.Popup {...props} ref={ref} className={(state) =>
    popup({ className: typeof className === 'function' ? className(state) : className })
  } />;
});

const Title = forwardRef<HTMLHeadingElement, Primitive.Title.Props>(function DrawerTitle(
  { className, ...props }, ref,
) {
  return <Primitive.Title {...props} ref={ref} className={(state) =>
    title({ className: typeof className === 'function' ? className(state) : className })
  } />;
});

export const Drawer: Omit<typeof Primitive, 'Title'> & { Title: typeof Title } = { ...Primitive, Popup, Title };
