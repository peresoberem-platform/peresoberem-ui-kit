import type { ButtonHTMLAttributes } from 'react';
import { IconCreate40PxLine, IconCreate40PxStroke, IconHamburger40PxLine, IconHamburger40PxStroke, IconRollUp40PxLine, IconRollUp40PxStroke } from '../../icons';

import styles from './CardActionRoundButton.module.css';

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

  const Icon =
    icon === 'createLine'
      ? IconCreate40PxLine
      : icon === 'createStroke'
        ? IconCreate40PxStroke
        : icon === 'menuLine'
          ? IconHamburger40PxLine
          : icon === 'menuStroke'
            ? IconHamburger40PxStroke
            : icon === 'rollUpLine' || icon === 'rollDownLine'
              ? IconRollUp40PxLine
              : IconRollUp40PxStroke;

  return (
    <button
      type="button"
      className={[styles.root, variantClass[variant], useTouched ? styles.touched : '', className].filter(Boolean).join(' ')}
      disabled={isDisabled}
      title={title}
      aria-label={ariaLabel ?? icon}
      aria-expanded={ariaExpanded}
      aria-haspopup={ariaHasPopup}
      aria-controls={ariaControls}
      onClick={onClick}
    >
      <span className={[styles.glyph, isDown ? styles.rotate180 : ''].filter(Boolean).join(' ')}>
        <Icon width={40} height={40} aria-hidden />
      </span>
    </button>
  );
};
