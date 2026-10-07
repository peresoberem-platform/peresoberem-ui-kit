import { clsx } from 'clsx';
import type { ButtonHTMLAttributes, ReactNode } from "react";

import styles from "./TopButton.module.scss";

export type TopButtonVariant = "white" | "yellow" | "emerald";

export type TopButtonProps = {
  variant?: TopButtonVariant;
  children?: ReactNode;
  className?: string;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children">;

/**
 * Кнопка шапки (Figma: Top Button — Top White / Top Yellow).
 */
const variantClass: Record<TopButtonVariant, string> = {
  white: styles.white,
  yellow: styles.yellow,
  emerald: styles.emerald,
};

export const TopButton = ({
  variant = "white",
  children,
  className,
  type = "button",
  ...rest
}: TopButtonProps) => {
  return (
    <button
      type={type}
      className={clsx(styles.root, variantClass[variant], className)}
      {...rest}
    >
      {children}
    </button>
  );
};
