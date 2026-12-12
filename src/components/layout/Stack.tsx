import { clsx } from 'clsx';
import {
  Children,
  cloneElement,
  forwardRef,
  isValidElement,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from 'react';

import styles from './Stack.module.scss';

export type StackDirection = 'column-reverse' | 'column' | 'row-reverse' | 'row';

export interface StackProps extends HTMLAttributes<HTMLDivElement> {
  direction?: StackDirection;
  divider?: ReactNode;
  spacing?: number;
}

function isRow(direction: StackDirection) {
  return direction === 'row' || direction === 'row-reverse';
}

function renderDivider(divider: ReactNode, direction: StackDirection, key: string) {
  if (!isValidElement(divider)) return divider;

  const element = divider as ReactElement<Record<string, unknown>>;
  return cloneElement(element, {
    key,
    ...(isRow(direction)
      ? { orientation: 'vertical', flexItem: true }
      : { orientation: 'horizontal' }),
  });
}

export const Stack = forwardRef<HTMLDivElement, StackProps>(function Stack(
  { direction = 'column', divider, spacing = 0, className, style, children, ...rest },
  ref,
) {
  const items = Children.toArray(children);
  const gap = spacing < 0 ? 0 : spacing;
  const content: ReactNode[] = [];

  items.forEach((child, index) => {
    if (index > 0 && divider != null) {
      content.push(renderDivider(divider, direction, `divider-${index}`));
    }
    content.push(child);
  });

  return (
    <div
      ref={ref}
      className={clsx(styles.root, styles[direction], className)}
      style={{ ...style, gap: `calc(var(--space-unit) * ${gap})` }}
      {...rest}
    >
      {content}
    </div>
  );
});
