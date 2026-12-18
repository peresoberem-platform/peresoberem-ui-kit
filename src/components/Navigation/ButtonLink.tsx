import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';

import type { IconColor } from '../../icons/color';
import { textButton } from '../../styles/button';
import { iconPaintStyle, iconSurfaceClassName } from '../../styles/iconSurface';
import { tv } from '../../styles/tv';

import type {
  ButtonDisabledVariant,
  ButtonSecondaryColor,
  ButtonSize,
  ButtonVariant,
} from '../Inputs/Button';
import { blockDisabledActivation, linkHover } from './surfaceLink';

const iconSlot = tv({
  base: 'inline-flex shrink-0 items-center justify-center',
  variants: {
    size: {
      lg: 'size-8 text-[40px]',
      md: 'ml-[5px] size-4 text-[20px]',
      sm: 'ml-[5px] size-4 text-[20px]',
      xs: 'size-4 text-[20px]',
    },
  },
});

type ButtonLinkOwn = {
  variant?: ButtonVariant;
  color?: IconColor;
  stroke?: boolean;
  secondaryColor?: ButtonSecondaryColor;
  disabledVariant?: ButtonDisabledVariant;
  disabled?: boolean;
  size?: ButtonSize;
  fullWidth?: boolean;
  fixedSize?: boolean;
  icon?: ReactNode;
  children: ReactNode;
};

export type ButtonLinkProps<T extends ElementType = 'a'> = ButtonLinkOwn & {
  component?: T;
} & Omit<ComponentPropsWithoutRef<T>, keyof ButtonLinkOwn | 'component'>;

export function ButtonLink<T extends ElementType = 'a'>({
  component,
  variant = 'filled',
    color = 'main',
    stroke = false,
  secondaryColor,
  disabledVariant,
  disabled = false,
  size = 'md',
  fullWidth = false,
  fixedSize = false,
  icon,
  children,
  className,
  style,
  onClick,
  onKeyDown,
  ...rest
}: ButtonLinkProps<T>) {
  const Root = component ?? 'a';
  const block = blockDisabledActivation(disabled);

  return (
    <Root
      {...rest}
      {...(disabled ? { 'aria-disabled': true } : {})}
      style={{ ...iconPaintStyle(color, secondaryColor), ...style }}
      className={textButton({
        size,
        fixedSize,
        fullWidth,
        leadingIcon: icon != null,
        className: iconSurfaceClassName({
          variant,
          color,
          stroke,
          secondaryColor,
          disabledVariant,
          disabledClass: true,
          className: [
            linkHover,
            'no-underline hover:no-underline aria-disabled:no-underline',
            stroke ? '' : 'disabled:border-0 aria-disabled:border-0',
            className,
          ]
            .filter(Boolean)
            .join(' '),
          corners: 'label',
          sized: false,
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
      {icon != null ? <span className={iconSlot({ size })}>{icon}</span> : null}
      {children}
    </Root>
  );
}
