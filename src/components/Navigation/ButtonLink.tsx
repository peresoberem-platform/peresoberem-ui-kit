import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';

import type { IconColor } from '../../icons/color';
import { buttonSurfaceClassName } from '../../styles/surfaces/buttonSurface.styles';
import { LabelSurfaceContent } from '../../surfaces/LabelSurfaceContent';
import { paintStyle, type SurfaceRadius } from '../../styles/surfaces/surface.styles';

import type {
  ButtonDisabledVariant,
  ButtonIconPosition,
  ButtonSecondaryColor,
  ButtonSize,
  ButtonVariant,
  ButtonWeight,
} from '../Inputs/Button';
import { blockDisabledActivation, linkHover } from './surfaceLink';

type ButtonLinkOwn = {
  variant?: ButtonVariant;
  color?: IconColor;
  radius?: SurfaceRadius;
  stroke?: boolean;
  secondaryColor?: ButtonSecondaryColor;
  disabledVariant?: ButtonDisabledVariant;
  disabled?: boolean;
  size?: ButtonSize;
  square?: boolean;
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
  square = false,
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

  return (
    <Root
      {...rest}
      {...(disabled ? { 'aria-disabled': true } : {})}
      style={{ ...paintStyle(color, secondaryColor), ...style }}
      className={buttonSurfaceClassName({
        size,
        square,
        fixedSize,
        fullWidth,
        weight,
        uppercase,
        leadingIcon: icon != null && iconPosition === 'start',
        trailingIcon: icon != null && iconPosition === 'end',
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
      <LabelSurfaceContent icon={icon} iconPosition={iconPosition} size={size}>
        {children}
      </LabelSurfaceContent>
    </Root>
  );
}
