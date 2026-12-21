import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';

import type { IconColor } from '../../icons/color';
import { buttonPress, buttonReset } from '../../styles/button';
import { IconSurfaceContent } from '../../styles/iconCount';
import { iconPaintStyle, iconSurfaceClassName } from '../../styles/iconSurface';
import { tv } from '../../styles/tv';

import type {
  IconButtonDisabledVariant,
  IconButtonSecondaryColor,
  IconButtonShape,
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
  variant?: IconButtonVariant;
  color?: IconColor;
  shape?: IconButtonShape;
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
  shape = 'circle',
  stroke = false,
  secondaryColor,
  disabledVariant,
  disabled = false,
  icon,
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
      style={{ ...iconPaintStyle(color, secondaryColor), ...style }}
      className={iconLink({
        className: iconSurfaceClassName({
          size,
          variant,
          color,
          shape,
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
        count={count}
        size={size}
        shape={shape}
        variant={variant}
        disabled={disabled}
        disabledVariant={disabledVariant}
        glyphClassName="inline-flex"
      />
    </Root>
  );
}
