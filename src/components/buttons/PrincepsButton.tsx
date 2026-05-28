import React from 'react';
import styles from './PrincepsButton.module.css';

export type PrincepsButtonVariant = 'main' | 'attr' | 'solution' | 'half';
export type PrincepsButtonState = 'base' | 'hover' | 'locked';
export type PrincepsButtonSize = '40x24' | '35x18' | '30x15' | '25x12';

export interface PrincepsButtonProps {
  variant?: PrincepsButtonVariant;
  state?: PrincepsButtonState;
  size?: PrincepsButtonSize;
  label: string;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
}

export const PrincepsButton: React.FC<PrincepsButtonProps> = ({
  variant = 'main',
  state = 'base',
  size = '40x24',
  label,
  className,
  disabled,
  onClick,
}) => {
  const isLocked = state === 'locked' || disabled;
  const showHover = state === 'hover' && !isLocked;

  return (
    <button
      type="button"
      className={[
        styles.button,
        styles[`size-${size}`],
        variant === 'half' ? styles[`widthHalf-${size}`] : styles[`widthFull-${size}`],
        isLocked ? styles.locked : styles[variant],
        showHover && styles.hover,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      onClick={onClick}
      disabled={isLocked}
    >
      {label}
    </button>
  );
};
