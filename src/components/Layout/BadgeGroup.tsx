import {
  Children,
  cloneElement,
  forwardRef,
  isValidElement,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from 'react';

import type { IconColor } from '../../icons/color';
import { paintStyle, paintSurfaceClassName, type SurfaceRadius } from '../../styles/surfaces/surface.styles';
import { tv } from '../../styles/tv';

import type { ButtonVariant } from '../Inputs/Button';
import { Separator } from '../Data display/Separator';

export type BadgeGroupVariant = ButtonVariant;
export type BadgeGroupColor = IconColor;
export type BadgeGroupRadius = SurfaceRadius;

export interface BadgeGroupProps extends HTMLAttributes<HTMLDivElement> {
  color?: BadgeGroupColor;
  variant?: BadgeGroupVariant;
  radius?: BadgeGroupRadius;
  stroke?: boolean;
  spacing?: number;
  padding?: number;
}

const badgeGroup = tv({
  base: 'box-border inline-flex flex-row items-center',
  variants: {
    radius: {
      small: 'rounded-small',
      base: 'rounded-base',
      large: 'rounded-large',
      circle: 'rounded-full',
    },
    stroke: {
      true: 'border-rule border-solid border-current',
      false: '',
    },
    painted: {
      true: '',
      false: 'bg-transparent',
    },
    greyStroke: {
      true: 'text-general-grey',
      false: '',
    },
  },
});

function step(value: number) {
  return value < 0 ? 0 : value;
}

function isSeparator(child: ReactNode): child is ReactElement<Record<string, unknown>> {
  return isValidElement(child) && child.type === Separator;
}

function renderChild(child: ReactNode, index: number) {
  if (!isSeparator(child)) return child;

  return cloneElement(child, {
    key: child.key ?? `separator-${index}`,
    orientation: 'vertical',
    flexItem: true,
  });
}

export const BadgeGroup = forwardRef<HTMLDivElement, BadgeGroupProps>(function BadgeGroup(
  {
    color,
    variant = 'filled',
    radius,
    stroke = false,
    spacing = 0,
    padding = 0,
    className,
    style,
    children,
    ...rest
  },
  ref,
) {
  const painted = color != null;
  const hasSurface = painted || stroke;
  const resolvedRadius = radius ?? (hasSurface ? 'base' : undefined);
  const gap = step(spacing);
  const inset = step(padding);
  const items = Children.toArray(children).map(renderChild);

  const surfaceClass = painted
    ? paintSurfaceClassName({
        variant,
        color,
        radius: resolvedRadius,
        stroke,
        corners: 'label',
        className,
      })
    : badgeGroup({
        ...(resolvedRadius != null ? { radius: resolvedRadius } : {}),
        stroke,
        painted: false,
        greyStroke: stroke,
        className,
      });

  return (
    <div
      ref={ref}
      {...rest}
      style={{
        ...(painted ? paintStyle(color) : {}),
        ...style,
        gap: `calc(var(--spacing) * ${gap})`,
        padding: `calc(var(--spacing) * ${inset})`,
      }}
      className={
        painted
          ? badgeGroup({ className: surfaceClass })
          : surfaceClass
      }
    >
      {items}
    </div>
  );
});
