import React from 'react';
import styles from './BasicButton.module.css';

type BasicButtonVariant = 'main' | 'light' | 'white' | 'black' | 'grey' | 'locked';
type BasicButtonState = 'base' | 'hover';
type BasicButtonSize = '40x18' | '30x18' | '30x15' | '25x15';

export interface BasicButtonProps {
  variant?: BasicButtonVariant;
  state?: BasicButtonState;
  size?: BasicButtonSize;
  label: string;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
}

export const BasicButton: React.FC<BasicButtonProps> = ({
  variant = 'main',
  state = 'base',
  size = '40x18',
  label,
  className,
  disabled,
  onClick,
}) => {
  const isLocked = variant === 'locked' || disabled;
  return (
    <button
      type="button"
      className={[
        styles.button,
        styles[`size-${size}`],
        styles[variant],
        state === 'hover' && styles.hover,
        isLocked && styles.locked,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      onClick={onClick}
      disabled={disabled}
    >
      {label}
    </button>
  );
};

