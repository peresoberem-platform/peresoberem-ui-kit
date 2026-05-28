import React from 'react';
import styles from './AnswerButton.module.css';

type AnswerButtonBackground = 'white' | 'color';
type AnswerButtonState = 'base' | 'hover' | 'locked';
type AnswerButtonType = 'ok' | 'no' | 'skip' | 'all';
type AnswerButtonSize = 'big' | 'medium' | 'small';

export interface AnswerButtonProps {
  background?: AnswerButtonBackground;
  state?: AnswerButtonState;
  variant?: AnswerButtonType;
  size?: AnswerButtonSize;
  label: string;
  className?: string;
  onClick?: () => void;
}

export const AnswerButton: React.FC<AnswerButtonProps> = ({
  background = 'white',
  state = 'base',
  variant = 'ok',
  size = 'medium',
  label,
  className,
  onClick,
}) => {
  const isLocked = state === 'locked';
  const variantKey = isLocked ? `${background}-locked` : `${background}-${variant}`;

  return (
    <button
      type="button"
      className={[
        styles.button,
        styles[`size-${size}`],
        styles[variantKey],
        isLocked && styles.locked,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      onClick={onClick}
    >
      {label}
    </button>
  );
};