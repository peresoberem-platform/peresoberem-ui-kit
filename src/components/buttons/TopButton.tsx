import { clsx } from 'clsx';
import type { ButtonHTMLAttributes, ReactNode } from "react";

import styles from "./TopButton.module.css";

export type TopButtonVariant = "white" | "yellow" | "emerald";

export type TopButtonProps = {
  variant?: TopButtonVariant;
  children?: ReactNode;
  className?: string;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children">;

/**
 * Кнопка шапки (Figma: Top Button — Top White / Top Yellow).
 */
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
      className={clsx(styles.root, variant === "yellow" ? styles.yellow : variant === "emerald" ? styles.emerald : styles.white, className)}
      {...rest}
    >
      {children}
    </button>
  );
};
