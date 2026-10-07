import { clsx } from 'clsx';
import type { ButtonHTMLAttributes, ComponentType } from 'react';
import { IconCreate40PxLine, IconCreate40PxStroke, IconHamburger40PxLine, IconHamburger40PxStroke, IconRollUp40PxLine, IconRollUp40PxStroke } from '../../icons';
import type { IconProps } from '../../icons';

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

const iconComponent: Record<CardActionRoundButtonIcon, ComponentType<IconProps>> = {
  createLine:    IconCreate40PxLine,
  createStroke:  IconCreate40PxStroke,
  menuLine:      IconHamburger40PxLine,
  menuStroke:    IconHamburger40PxStroke,
  rollUpLine:    IconRollUp40PxLine,
  rollUpStroke:  IconRollUp40PxStroke,
  rollDownLine:  IconRollUp40PxLine,
  rollDownStroke: IconRollUp40PxStroke,
};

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
  const IconComponent = iconComponent[icon];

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
        <IconComponent width={40} height={40} aria-hidden />
      </span>
    </button>
  );
};
