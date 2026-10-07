import { clsx } from 'clsx';
import type { ButtonHTMLAttributes, ComponentType } from 'react';
import { Icon, type IconComponentProps, type IconVariant } from '../../icons';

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

/** rollDown — тот же глиф, что rollUp: разворот делает CSS. */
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

type CardActionRoundButtonA11yProps = Pick<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'aria-expanded' | 'aria-haspopup' | 'aria-controls'
>;

export interface CardActionRoundButtonProps extends CardActionRoundButtonA11yProps {
  icon: CardActionRoundButtonIcon;
  variant?: CardActionRoundButtonVariant;
  touched?: boolean;
  className?: string;
  disabled?: boolean;
  title?: string;
  'aria-label'?: string;
  onClick?: () => void;
}

export const CardActionRoundButton = ({
  icon,
  variant = 'emerald',
  touched = false,
  className,
  disabled,
  title,
  'aria-label': ariaLabel,
  onClick,
  'aria-expanded': ariaExpanded,
  'aria-haspopup': ariaHasPopup,
  'aria-controls': ariaControls,
}: CardActionRoundButtonProps) => {
  const isDisabled = disabled ?? variant === 'gray';
  const useTouched = touched && !isDisabled;
  const isDown = icon === 'rollDownLine' || icon === 'rollDownStroke';
  const Glyph = glyphByIcon[icon];

  return (
    <button
      type="button"
      className={clsx(styles.root, variantClass[variant], useTouched ? styles.touched : '', className)}
      disabled={isDisabled}
      title={title}
      aria-label={ariaLabel ?? icon}
      aria-expanded={ariaExpanded}
      aria-haspopup={ariaHasPopup}
      aria-controls={ariaControls}
      onClick={onClick}
    >
      <span className={clsx(styles.glyph, isDown ? styles.rotate180 : '')}>
        <Glyph size={40} variant={variantOf(icon)} aria-hidden />
      </span>
    </button>
  );
};
