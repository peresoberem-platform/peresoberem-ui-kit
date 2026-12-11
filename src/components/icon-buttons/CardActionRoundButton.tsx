import { clsx } from 'clsx';
import type { ButtonHTMLAttributes, ComponentType } from 'react';
import { forwardRef } from 'react';

import type { GlyphProps } from '../../icons';
import CreateIcon from '../../icons/Create';
import CreateStrokeIcon from '../../icons/CreateStroke';
import HamburgerIcon from '../../icons/Hamburger';
import HamburgerStrokeIcon from '../../icons/HamburgerStroke';
import RollUpIcon from '../../icons/RollUp';
import RollUpStrokeIcon from '../../icons/RollUpStroke';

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

const glyphByIcon: Record<CardActionRoundButtonIcon, ComponentType<GlyphProps>> = {
  createLine: CreateIcon,
  createStroke: CreateStrokeIcon,
  menuLine: HamburgerIcon,
  menuStroke: HamburgerStrokeIcon,
  rollUpLine: RollUpIcon,
  rollUpStroke: RollUpStrokeIcon,
  rollDownLine: RollUpIcon,
  rollDownStroke: RollUpStrokeIcon,
};

const variantClass: Record<CardActionRoundButtonVariant, string> = {
  white: styles.white,
  emerald: styles.emerald,
  gray: styles.gray,
};

export interface CardActionRoundButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  icon: CardActionRoundButtonIcon;
  variant?: CardActionRoundButtonVariant;
}

export const CardActionRoundButton = forwardRef<HTMLButtonElement, CardActionRoundButtonProps>(
  function CardActionRoundButton(
    { icon, variant = 'emerald', className, disabled, 'aria-label': ariaLabel, ...rest },
    ref,
  ) {
    const isDisabled = disabled ?? variant === 'gray';
    const isDown = icon === 'rollDownLine' || icon === 'rollDownStroke';
    const Glyph = glyphByIcon[icon];

    return (
      <BaseIconButton
        ref={ref}
        className={clsx(styles.root, variantClass[variant], className)}
        disabled={isDisabled}
        aria-label={ariaLabel ?? icon}
        glyphClassName={clsx(styles.glyph, isDown && styles.rotate180)}
        glyph={<Glyph />}
        {...rest}
      />
    );
  },
);
