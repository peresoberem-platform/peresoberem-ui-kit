import type { ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './PrincepsButton.module.css';

export type PrincepsButtonVariant = 'main' | 'attr' | 'solution' | 'half';
export type PrincepsButtonSize = '40x24' | '35x18' | '30x15' | '25x12';

export interface PrincepsButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  variant?: PrincepsButtonVariant;
  size?: PrincepsButtonSize;
  children: ReactNode;
}

export const PrincepsButton = ({
  variant = 'main',
  size = '40x24',
  children,
  className,
  type = 'button',
  ...rest
}: PrincepsButtonProps) => (
  <button
    type={type}
    className={[
      styles.button,
      styles[`size-${size}`],
      variant === 'half' ? styles[`widthHalf-${size}`] : styles[`widthFull-${size}`],
      styles[variant],
      className,
    ]
      .filter(Boolean)
      .join(' ')}
    {...rest}
  >
    {children}
  </button>
);
