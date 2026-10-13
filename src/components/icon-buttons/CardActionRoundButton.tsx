import { clsx } from 'clsx';
import type { ButtonHTMLAttributes, ComponentType } from 'react';
import { forwardRef } from 'react';

import { Icon, type IconComponentProps, type IconVariant } from '../../icons';

import { BaseIconButton } from './BaseIconButton';

import styles from './CardActionRoundButton.module.scss';

export type CardActionRoundButtonIcon =
  | 'createLine'
  | 'createStroke'
  | 'menuLine'
  | 'menuStroke'
  | 'rollUpLine'
  | 'rollUpStroke'
  | 'rollDownLine'
  | 'rollDownStroke';

export type CardActionRoundButtonVariant = 'white' | 'emerald' | 'gray';

const glyphByIcon: Record<CardActionRoundButtonIcon, ComponentType<IconComponentProps>> = {
  createLine:     Icon.Create,
  createStroke:   Icon.Create,
  menuLine:       Icon.Hamburger,
  menuStroke:     Icon.Hamburger,
  rollUpLine:     Icon.RollUp,
  rollUpStroke:   Icon.RollUp,
  rollDownLine:   Icon.RollUp,
  rollDownStroke: Icon.RollUp,
};

const variantOf = (icon: CardActionRoundButtonIcon): IconVariant =>
  icon.endsWith('Stroke') ? 'stroke' : 'line';

const variantClass: Record<CardActionRoundButtonVariant, string> = {
  white: styles.white,
  emerald: styles.emerald,
  gray: styles.gray,
};

export interface CardActionRoundButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  icon: CardActionRoundButtonIcon;
  variant?: CardActionRoundButtonVariant;
  touched?: boolean;
}

export const CardActionRoundButton = forwardRef<HTMLButtonElement, CardActionRoundButtonProps>(
  function CardActionRoundButton(
    { icon, variant = 'emerald', touched = false, className, disabled, 'aria-label': ariaLabel, ...rest },
    ref,
  ) {
    const isDisabled = disabled ?? variant === 'gray';
    const useTouched = touched && !isDisabled;
    const isDown = icon === 'rollDownLine' || icon === 'rollDownStroke';
    const Glyph = glyphByIcon[icon];

    return (
      <BaseIconButton
        ref={ref}
        className={clsx(styles.root, variantClass[variant], useTouched && styles.touched, className)}
        disabled={isDisabled}
        aria-label={ariaLabel ?? icon}
        glyphClassName={clsx(styles.glyph, isDown && styles.rotate180)}
        glyph={<Glyph size={40} variant={variantOf(icon)} />}
        {...rest}
      />
    );
  },
);
