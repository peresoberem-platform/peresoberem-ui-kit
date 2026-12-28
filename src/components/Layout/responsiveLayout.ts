import type { CSSProperties, HTMLAttributes } from 'react';
import { tv } from '../../styles/tv';
import './responsiveLayout.scss';

const breakpoints = ['base', 'md', 'lg', 'xl'] as const;
type Breakpoint = typeof breakpoints[number];
type Scalar = string | number | boolean;
export type Responsive<T> = T | Partial<Record<Breakpoint, T>> | readonly (T | null)[];
export type Property<K extends keyof CSSProperties> = Responsive<NonNullable<CSSProperties[K]>>;
export type ContainerProps = HTMLAttributes<HTMLDivElement> & {
  inline?: Responsive<boolean>;
  gap?: Responsive<number | string>;
  rowGap?: Responsive<number | string>;
  columnGap?: Responsive<number | string>;
  alignItems?: Property<'alignItems'>;
  alignContent?: Property<'alignContent'>;
  justifyItems?: Property<'justifyItems'>;
  justifyContent?: Property<'justifyContent'>;
};

export function spacing(value: number | string) {
  return typeof value === 'number' ? `calc(var(--spacing) * ${Math.max(0, value)})` : value;
}

function at<T extends Scalar>(input: Responsive<T> | undefined, index: number): T | undefined {
  if (typeof input !== 'object') return input;
  const values = input as Partial<Record<Breakpoint, T>>;
  for (let i = index; i >= 0; i--) {
    const value = Array.isArray(input) ? input[i] : values[breakpoints[i]];
    if (value != null) return value;
  }
}

type ReadValue = <T extends Scalar>(input?: Responsive<T>) => T | undefined;
const root = tv({});

export function layoutProps(
  className: string | undefined,
  style: CSSProperties | undefined,
  resolve: (read: ReadValue) => Record<string, string | number | undefined>,
): { className: string; style: CSSProperties } {
  const classes: string[] = [];
  const variables: Record<string, string | number> = {};
  let previous: Record<string, string | number | undefined> = {};
  breakpoints.forEach((breakpoint, index) => {
    const current = resolve(input => at(input, index));
    for (const [property, value] of Object.entries(current)) {
      if (value == null || value === previous[property]) continue;
      const slot = `ui-layout-${breakpoint}-${property}`;
      classes.push(slot);
      variables[`--${slot}`] = value;
    }
    previous = current;
  });
  return { className: root({ className: [...classes, className] }), style: { ...variables, ...style } };
}

export function containerValues(props: ContainerProps, read: ReadValue, display: 'flex' | 'grid') {
  const gap = read(props.gap);
  const row = read(props.rowGap) ?? gap;
  const column = read(props.columnGap) ?? gap;
  return {
    display: read(props.inline) ? `inline-${display}` : display,
    'row-gap': row == null ? undefined : spacing(row),
    'column-gap': column == null ? undefined : spacing(column),
    'align-items': read(props.alignItems),
    'align-content': read(props.alignContent),
    'justify-items': read(props.justifyItems),
    'justify-content': read(props.justifyContent),
  };
}

export function cssLength(value: string | number | undefined) {
  return typeof value === 'number' ? `${value}px` : value;
}

export function mapResponsive<T extends Scalar>(resolve: (read: ReadValue) => T | undefined) {
  return breakpoints.map((_, index) => resolve(input => at(input, index)) ?? null);
}
