import { forwardRef, type ComponentPropsWithRef, type CSSProperties, type JSX, type Ref } from 'react';
import { Accordion as Base } from '@base-ui/react/accordion';
import type { IconColor } from '../../icons/color';
import { paintStyle, paintSurface, resolveSurfaceTone, type SurfaceRadius } from '../../styles/surfaces/surface.styles';
import { tv } from '../../styles/tv';

const surface = tv({
  variants: {
    radius: { none: 'rounded-none', small: 'rounded-small', base: 'rounded-base', large: 'rounded-large', circle: 'rounded-circle' },
  },
});

function resolve<State, Value>(prop: Value | ((state: State) => Value), state: State): Value {
  return typeof prop === 'function' ? (prop as (state: State) => Value)(state) : prop;
}

type RootProps<Value> = Base.Root.Props<Value> & {
  gap?: number;
  radius?: SurfaceRadius;
  iconRotation?: 90 | 180;
};

const Root = forwardRef(function Root<Value>(
  { gap = 0, radius = 'base', iconRotation = 180, style, className, ...props }: RootProps<Value>,
  ref: Ref<HTMLDivElement>,
) {
  return <Base.Root<Value> {...props} ref={ref}
    className={state => surface({ radius, className: ['flex flex-col overflow-clip', resolve(className, state)] })}
    style={state => ({
      '--accordion-open-angle': `${iconRotation}deg`,
      gap: `calc(var(--spacing) * ${Math.max(0, gap)})`,
      ...resolve(style, state),
    } as CSSProperties)}
  />;
}) as <Value = Base.Root.State['value'][number]>(props: RootProps<Value>) => JSX.Element;

type LocalRadius = SurfaceRadius | 'none';
type HeaderProps = Base.Header.Props & { radius?: LocalRadius; color?: IconColor; secondaryColor?: IconColor };

const Header = forwardRef<HTMLHeadingElement, HeaderProps>(function Header(
  { color = 'black', secondaryColor, radius = 'none', className, style, ...props }, ref,
) {
  const palette = { color, secondaryColor, variant: 'filled' } as const;
  return <Base.Header {...props} ref={ref}
    className={state => paintSurface({
      variant: 'filled', tone: resolveSurfaceTone(palette),
      className: surface({ radius, className: ['m-0', resolve(className, state)] }),
    })}
    style={state => ({ ...paintStyle(color, secondaryColor), ...resolve(style, state) })}
  />;
});

const trigger = tv({
  base: 'flex w-full cursor-pointer items-center gap-2 border-0 bg-transparent p-2 text-left [color:inherit] [font:inherit] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current disabled:cursor-default motion-safe:transition-[--accordion-icon-rotation] motion-safe:duration-200 motion-safe:ease-out [--accordion-icon-rotation:0deg] data-panel-open:[--accordion-icon-rotation:var(--accordion-open-angle)]',
});

const Trigger = forwardRef<HTMLElement, ComponentPropsWithRef<typeof Base.Trigger>>(function Trigger(
  { className, ...props }, ref,
) {
  return <Base.Trigger {...props} ref={ref} className={state => trigger({ className: resolve(className, state) })} />;
});

const Panel = forwardRef<HTMLDivElement, Base.Panel.Props & { radius?: LocalRadius }>(function Panel(
  { className, radius = 'none', ...props }, ref,
) {
  return (
    <Base.Panel
      {...props}
      ref={ref}
      className={state => surface({
        radius,
        className: [
          'overflow-clip motion-safe:h-[var(--accordion-panel-height)] motion-safe:transition-[height] motion-safe:duration-200 motion-safe:ease-out',
          'motion-safe:data-starting-style:h-0 motion-safe:data-ending-style:h-0',
          resolve(className, state),
        ],
      })}
    />
  );
});

export const Accordion = { Root, Item: Base.Item, Header, Trigger, Panel };
