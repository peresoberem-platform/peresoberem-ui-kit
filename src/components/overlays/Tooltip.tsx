import {
  Fragment,
  cloneElement,
  forwardRef,
  isValidElement,
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';
import { Tooltip as TooltipPrimitive } from '@base-ui/react/tooltip';
import { tv } from 'tailwind-variants';

export type TooltipPlacement =
  | 'bottom'
  | 'bottom-start'
  | 'bottom-end'
  | 'top'
  | 'top-start'
  | 'top-end';

type AnchorProps = {
  ref?: Ref<HTMLElement | null>;
  'aria-describedby'?: string;
  onPointerDown?: (event: ReactPointerEvent<HTMLElement>) => void;
  onPointerEnter?: (event: ReactPointerEvent<HTMLElement>) => void;
  onPointerLeave?: (event: ReactPointerEvent<HTMLElement>) => void;
  onPointerUp?: (event: ReactPointerEvent<HTMLElement>) => void;
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  onFocus?: (event: FocusEvent<HTMLElement>) => void;
  onBlur?: (event: FocusEvent<HTMLElement>) => void;
  onKeyDown?: (event: KeyboardEvent<HTMLElement>) => void;
};

export type TooltipProps = {
  title: ReactNode;
  placement?: TooltipPlacement;
  arrow?: boolean;
  open?: boolean;
  disableHoverListener?: boolean;
  disableFocusListener?: boolean;
  disableTouchListener?: boolean;
  disableClickListener?: boolean;
  children: ReactElement<AnchorProps>;
};

const bubble = tv({
  base: [
    'relative z-[1100] inline-flex w-max max-w-[340px] flex-col items-center',
    'pointer-events-none font-card [filter:drop-shadow(0_0_4px_var(--color-general-black-25))]',
  ],
  variants: {
    side: {
      top: 'pb-[5px]',
      bottom: 'pt-[5px]',
    },
  },
});

const bubbleBody = tv({
  base: 'flex w-max max-w-[340px] items-center justify-center rounded-small bg-general-black p-[var(--space-2)]',
});

const bubbleText = tv({
  base: 'max-w-[320px] text-center font-medium text-[length:var(--font-size-15)] leading-[var(--line-height-18)] break-words text-general-white',
});

const arrowMark = tv({
  base: 'size-0 shrink-0 border-x-[3.75px] border-x-transparent',
  variants: {
    side: {
      top: 'border-t-[5px] border-t-general-black',
      bottom: 'border-b-[5px] border-b-general-black',
    },
  },
});

function placementParts(placement: TooltipPlacement): { side: 'top' | 'bottom'; align: 'start' | 'center' | 'end' } {
  const side = placement.startsWith('top') ? 'top' : 'bottom';
  const align = placement.endsWith('-start') ? 'start' : placement.endsWith('-end') ? 'end' : 'center';
  return { side, align };
}

function assignRef<T>(ref: Ref<T> | undefined, node: T) {
  if (typeof ref === 'function') ref(node);
  else if (ref) ref.current = node;
}

export const Tooltip = forwardRef<HTMLElement, TooltipProps>(function Tooltip(
  {
    title,
    placement = 'bottom',
    arrow = true,
    open,
    disableHoverListener = false,
    disableFocusListener = false,
    disableTouchListener = false,
    disableClickListener = true,
    children,
  },
  ref,
) {
  if (!isValidElement(children) || children.type === Fragment) {
    throw new Error('Tooltip expects a single element as children.');
  }

  const tooltipId = useId();
  const triggerId = useId();
  const anchorRef = useRef<HTMLElement>(null);
  const ignoreMouse = useRef(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touched, setTouched] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const { side, align } = placementParts(placement);
  const controlled = open !== undefined;
  const visible = controlled
    ? open
    : !dismissed &&
      ((!disableHoverListener && hovered) ||
        (!disableFocusListener && focused) ||
        (!disableTouchListener && touched) ||
        (!disableClickListener && clicked));

  useEffect(() => {
    if (controlled || disableClickListener || !clicked) return undefined;
    const onPointerDown = (event: PointerEvent) => {
      const anchor = anchorRef.current;
      if (!anchor || anchor.contains(event.target as Node)) return;
      setClicked(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [controlled, disableClickListener, clicked]);

  const describedBy = [children.props['aria-describedby'], visible ? tooltipId : undefined].filter(Boolean).join(' ');

  const anchor = cloneElement(children, {
    ref: (node: HTMLElement | null) => {
      anchorRef.current = node;
      assignRef(ref, node);
      assignRef(children.props.ref, node);
    },
    'aria-describedby': describedBy || undefined,
    onPointerDown: (event: ReactPointerEvent<HTMLElement>) => {
      children.props.onPointerDown?.(event);
      if (controlled || event.defaultPrevented || event.pointerType !== 'touch' || disableTouchListener) return;
      ignoreMouse.current = true;
      setTouched(true);
      setDismissed(false);
    },
    onPointerEnter: (event: ReactPointerEvent<HTMLElement>) => {
      children.props.onPointerEnter?.(event);
      if (controlled || event.defaultPrevented) return;
      if (event.pointerType === 'touch') {
        ignoreMouse.current = true;
        if (disableTouchListener) return;
        setTouched(true);
        setDismissed(false);
        return;
      }
      if (ignoreMouse.current || disableHoverListener) return;
      setHovered(true);
      setDismissed(false);
    },
    onPointerLeave: (event: ReactPointerEvent<HTMLElement>) => {
      children.props.onPointerLeave?.(event);
      if (controlled || event.defaultPrevented) return;
      if (event.pointerType === 'touch') {
        if (!disableTouchListener) setTouched(false);
        return;
      }
      if (ignoreMouse.current) {
        ignoreMouse.current = false;
        return;
      }
      if (!disableHoverListener) setHovered(false);
    },
    onPointerUp: (event: ReactPointerEvent<HTMLElement>) => {
      children.props.onPointerUp?.(event);
      if (controlled || event.defaultPrevented || event.pointerType !== 'touch' || disableTouchListener) return;
      setTouched(false);
    },
    onClick: (event: MouseEvent<HTMLElement>) => {
      children.props.onClick?.(event);
      if (controlled || event.defaultPrevented || disableClickListener) return;
      setClicked(true);
      setDismissed(false);
    },
    onFocus: (event: FocusEvent<HTMLElement>) => {
      children.props.onFocus?.(event);
      if (controlled || event.defaultPrevented || disableFocusListener) return;
      setFocused(true);
      setDismissed(false);
    },
    onBlur: (event: FocusEvent<HTMLElement>) => {
      children.props.onBlur?.(event);
      if (controlled || event.defaultPrevented) return;
      setFocused(false);
      setDismissed(false);
    },
    onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
      children.props.onKeyDown?.(event);
      if (controlled || event.defaultPrevented || event.key !== 'Escape') return;
      setDismissed(true);
    },
  });

  return (
    <TooltipPrimitive.Root open={visible} triggerId={visible ? triggerId : null}>
      <TooltipPrimitive.Trigger id={triggerId} delay={0} closeOnClick={false} render={anchor} />
      <TooltipPrimitive.Portal>
        <TooltipPrimitive.Positioner
          side={side}
          align={align}
          sideOffset={8}
          collisionAvoidance={{ side: 'none', align: 'none', fallbackAxisSide: 'none' }}
        >
          <TooltipPrimitive.Popup
            id={tooltipId}
            role="tooltip"
            className={bubble({ side })}
          >
            {arrow ? (
              <TooltipPrimitive.Arrow
                style={side === 'top' ? { top: 'auto', bottom: 0 } : { top: 0, bottom: 'auto' }}
                render={<span className={arrowMark({ side })} />}
              />
            ) : null}
            <div className={bubbleBody()}>
              <div className={bubbleText()}>{title}</div>
            </div>
          </TooltipPrimitive.Popup>
        </TooltipPrimitive.Positioner>
      </TooltipPrimitive.Portal>
    </TooltipPrimitive.Root>
  );
});
