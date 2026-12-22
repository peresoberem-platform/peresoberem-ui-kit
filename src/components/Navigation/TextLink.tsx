import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';

import ArrowLeftFullIcon from '../../icons/ArrowLeftFull';
import ArrowRightFullIcon from '../../icons/ArrowRightFull';
import { iconColorVar, type IconColor } from '../../icons/color';
import { tv } from '../../styles/tv';

export type TextLinkSize = 'xs' | 'sm' | 'md' | 'lg';
export type TextLinkFontStyle = 'italic' | 'normal';
export type TextLinkIconPosition = 'start' | 'end';

const textLink = tv({
  base: [
    'm-0 inline-flex items-center gap-1 border-0 bg-transparent p-0',
    'font-sans font-normal no-underline hover:no-underline',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-general-emerald',
  ],
  variants: {
    size: {
      xs: 'text-10',
      sm: 'text-12',
      md: 'text-15',
      lg: 'text-18',
    },
    fontStyle: {
      italic: 'italic',
      normal: 'not-italic',
    },
  },
  defaultVariants: {
    size: 'md',
    fontStyle: 'italic',
  },
});

const iconSlot = tv({
  base: 'inline-flex size-[1em] shrink-0 items-center justify-center',
});

type TextLinkOwn = {
  size?: TextLinkSize;
  color?: IconColor;
  fontStyle?: TextLinkFontStyle;
  icon?: ReactNode;
  iconPosition?: TextLinkIconPosition;
  hideIcon?: boolean;
  children: ReactNode;
};

export type TextLinkProps<T extends ElementType = 'a'> = TextLinkOwn & {
  component?: T;
} & Omit<ComponentPropsWithoutRef<T>, keyof TextLinkOwn | 'component'>;

export function TextLink<T extends ElementType = 'a'>({
  component,
  size = 'md',
  color = 'grey',
  fontStyle = 'italic',
  icon,
  iconPosition = 'start',
  hideIcon = false,
  children,
  className,
  style,
  ...rest
}: TextLinkProps<T>) {
  const Root = component ?? 'a';
  const glyph = icon ?? (iconPosition === 'end' ? <ArrowRightFullIcon /> : <ArrowLeftFullIcon />);

  return (
    <Root
      {...rest}
      style={{ color: iconColorVar[color], ...style }}
      className={textLink({ size, fontStyle, className })}
    >
      {!hideIcon && iconPosition === 'start' ? <span className={iconSlot()}>{glyph}</span> : null}
      {children}
      {!hideIcon && iconPosition === 'end' ? <span className={iconSlot()}>{glyph}</span> : null}
    </Root>
  );
}
