import {
  Fragment,
  cloneElement,
  forwardRef,
  isValidElement,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent,
  type HTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';

import styles from './Tooltip.module.scss';

export type TooltipPlacement =
  | 'bottom'
  | 'bottom-start'
  | 'bottom-end'
  | 'top'
  | 'top-start'
  | 'top-end';

type AnchorProps = HTMLAttributes<HTMLElement> & { ref?: Ref<HTMLElement | null> };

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

const GAP = 8;
const ARROW_HALF = 3.75;

type Box = {
  top: number;
  left: number;
  arrowShift: number;
};

function geometry(anchor: DOMRect, bubble: DOMRect, placement: TooltipPlacement): Box {
  const above = placement.startsWith('top');
  const align = placement.endsWith('-start') ? 'start' : placement.endsWith('-end') ? 'end' : 'center';
  const top = above ? anchor.top - bubble.height - GAP : anchor.bottom + GAP;
  const left =
    align === 'start'
      ? anchor.left
      : align === 'end'
        ? anchor.right - bubble.width
        : anchor.left + (anchor.width - bubble.width) / 2;
  const desired = anchor.left + anchor.width / 2 - left;
  const limit = Math.max(ARROW_HALF, bubble.width - ARROW_HALF);
  const arrowCenter = Math.min(limit, Math.max(ARROW_HALF, desired));

  return { top, left, arrowShift: arrowCenter - bubble.width / 2 };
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
  const anchorRef = useRef<HTMLElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const ignoreMouse = useRef(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touched, setTouched] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [box, setBox] = useState<Box | null>(null);

  const controlled = open !== undefined;
  const visible = controlled
    ? open
    : !dismissed &&
      ((!disableHoverListener && hovered) ||
        (!disableFocusListener && focused) ||
        (!disableTouchListener && touched) ||
        (!disableClickListener && clicked));
  const above = placement.startsWith('top');

  useLayoutEffect(() => {
    if (!visible) {
      setBox(null);
      return undefined;
    }

    const measure = () => {
      const anchor = anchorRef.current;
      const bubble = bubbleRef.current;
      if (!anchor || !bubble) return;
      const next = geometry(anchor.getBoundingClientRect(), bubble.getBoundingClientRect(), placement);
      setBox((current) =>
        current && current.top === next.top && current.left === next.left && current.arrowShift === next.arrowShift
          ? current
          : next,
      );
    };

    measure();
    const observer = new ResizeObserver(measure);
    if (anchorRef.current) observer.observe(anchorRef.current);
    if (bubbleRef.current) observer.observe(bubbleRef.current);
    window.addEventListener('scroll', measure, true);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', measure, true);
      window.removeEventListener('resize', measure);
    };
  }, [visible, placement, arrow, title]);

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

  const describedBy = [children.props['aria-describedby'], visible ? tooltipId : undefined]
    .filter(Boolean)
    .join(' ');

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

  const arrowEl = arrow ? (
    <span
      className={[styles.arrow, above ? styles.arrowBottom : styles.arrowTop].join(' ')}
      style={{ transform: `translateX(${box?.arrowShift ?? 0}px)` }}
      aria-hidden
    />
  ) : null;

  const bubble =
    visible && typeof document !== 'undefined'
      ? createPortal(
          <div
            ref={bubbleRef}
            id={tooltipId}
            className={styles.root}
            role="tooltip"
            style={{
              top: box?.top ?? 0,
              left: box?.left ?? 0,
              visibility: box ? 'visible' : 'hidden',
            }}
          >
            {!above && arrowEl}
            <div className={styles.body}>
              <div className={styles.content}>{title}</div>
            </div>
            {above && arrowEl}
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      {anchor}
      {bubble}
    </>
  );
});
