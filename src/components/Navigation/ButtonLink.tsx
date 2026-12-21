import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';

import type { IconColor } from '../../icons/color';
import { textButton } from '../../styles/button';
import { iconPaintStyle, iconSurfaceClassName, type SurfaceRadius } from '../../styles/iconSurface';
import { tv } from '../../styles/tv';

import type {
  ButtonDisabledVariant,
  ButtonIconPosition,
  ButtonSecondaryColor,
  ButtonSize,
  ButtonVariant,
  ButtonWeight,
} from '../Inputs/Button';
import { blockDisabledActivation, linkHover } from './surfaceLink';

const iconSlot = tv({
  base: 'inline-flex shrink-0 items-center justify-center',
  variants: {
    size: {
      xl: 'size-8 text-[40px]',
      lg: 'size-4 text-[20px]',
      md: 'size-4 text-[20px]',
      sm: 'size-4 text-[20px]',
      xs: 'size-4 text-[20px]',
    },
    iconPosition: {
      start: '',
      end: '',
    },
  },
  compoundVariants: [
    { size: 'lg', iconPosition: 'start', class: 'ml-[5px]' },
    { size: 'md', iconPosition: 'start', class: 'ml-[5px]' },
    { size: 'sm', iconPosition: 'start', class: 'ml-[5px]' },
    { size: 'lg', iconPosition: 'end', class: 'mr-[5px]' },
    { size: 'md', iconPosition: 'end', class: 'mr-[5px]' },
    { size: 'sm', iconPosition: 'end', class: 'mr-[5px]' },
  ],
});

type ButtonLinkOwn = {
  variant?: ButtonVariant;
  color?: IconColor;
  radius?: SurfaceRadius;
  stroke?: boolean;
  secondaryColor?: ButtonSecondaryColor;
  disabledVariant?: ButtonDisabledVariant;
  disabled?: boolean;
  size?: ButtonSize;
  fullWidth?: boolean;
  fixedSize?: boolean;
  icon?: ReactNode;
  iconPosition?: ButtonIconPosition;
  weight?: ButtonWeight;
  uppercase?: boolean;
  children: ReactNode;
};

export type ButtonLinkProps<T extends ElementType = 'a'> = ButtonLinkOwn & {
  component?: T;
} & Omit<ComponentPropsWithoutRef<T>, keyof ButtonLinkOwn | 'component'>;

export function ButtonLink<T extends ElementType = 'a'>({
  component,
  variant = 'filled',
    color = 'main',
    radius,
    stroke = false,
  secondaryColor,
  disabledVariant,
  disabled = false,
  size = 'md',
  fullWidth = false,
  fixedSize = false,
  icon,
  iconPosition = 'start',
  weight = 'normal',
  uppercase = false,
  children,
  className,
  style,
  onClick,
  onKeyDown,
  ...rest
}: ButtonLinkProps<T>) {
  const Root = component ?? 'a';
  const block = blockDisabledActivation(disabled);
  const iconNode = icon != null ? <span className={iconSlot({ size, iconPosition })}>{icon}</span> : null;

  return (
    <Root
      {...rest}
      {...(disabled ? { 'aria-disabled': true } : {})}
      style={{ ...iconPaintStyle(color, secondaryColor), ...style }}
      className={textButton({
        size,
        fixedSize,
        fullWidth,
        weight,
        uppercase,
        leadingIcon: icon != null && iconPosition === 'start',
        trailingIcon: icon != null && iconPosition === 'end',
        className: iconSurfaceClassName({
          variant,
          color,
          radius,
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
      {iconPosition === 'end' ? null : iconNode}
      {children}
      {iconPosition === 'end' ? iconNode : null}
    </Root>
  );
}
