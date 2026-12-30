import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';

import type { IconColor } from '../../icons/color';
import { buttonPress, buttonReset } from '../../styles/buttonBase.styles';
import { paintStyle, type SurfaceRadius } from '../../styles/surfaces/surface.styles';
import { iconSurfaceClassName } from '../../styles/surfaces/iconSurface.styles';
import { IconSurfaceContent, type IconSize } from '../../surfaces/IconSurfaceContent';
import { tv } from '../../styles/tv';

import type {
  IconButtonDisabledVariant,
  IconButtonSecondaryColor,
  IconButtonSize,
  IconButtonVariant,
} from '../Inputs/IconButton';
import { blockDisabledActivation, linkHover } from './surfaceLink';

const iconLink = tv({
  extend: buttonReset,
  base: [buttonPress(), linkHover, 'border-none no-underline text-inherit'],
});

type IconLinkOwn = {
  size?: IconButtonSize;
  iconSize?: IconSize;
  variant?: IconButtonVariant;
  color?: IconColor;
  radius?: SurfaceRadius;
  stroke?: boolean;
  secondaryColor?: IconButtonSecondaryColor;
  disabledVariant?: IconButtonDisabledVariant;
  disabled?: boolean;
  icon: ReactNode;
  count?: number;
};

export type IconLinkProps<T extends ElementType = 'a'> = IconLinkOwn & {
  component?: T;
} & Omit<ComponentPropsWithoutRef<T>, keyof IconLinkOwn | 'component'>;

export function IconLink<T extends ElementType = 'a'>({
  component,
  size = 'md',
  variant = 'filled',
  color = 'main',
  radius,
  stroke = false,
  secondaryColor,
  disabledVariant,
  disabled = false,
  icon,
  iconSize,
  count,
  className,
  style,
  onClick,
  onKeyDown,
  ...rest
}: IconLinkProps<T>) {
  const Root = component ?? 'a';
  const block = blockDisabledActivation(disabled);

  return (
    <Root
      {...rest}
      {...(disabled ? { 'aria-disabled': true } : {})}
      style={{ ...paintStyle(color, secondaryColor), ...style }}
      className={iconLink({
        className: iconSurfaceClassName({
          size,
          variant,
          color,
          radius,
          stroke,
          secondaryColor,
          disabledVariant,
          disabledClass: true,
          count: count != null,
          className: [stroke ? '' : 'disabled:border-0 aria-disabled:border-0', className]
            .filter(Boolean)
            .join(' '),
        }),
      })}
      onClick={(event) => {
        onClick?.(event);
        block.onClick(event);
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        block.onKeyDown(event);
      }}
    >
      <IconSurfaceContent
        icon={icon}
        iconSize={iconSize}
        count={count}
        size={size}
        radius={radius}
        variant={variant}
        disabled={disabled}
        disabledVariant={disabledVariant}
        animateGlyph={false}
      />
    </Root>
  );
}
