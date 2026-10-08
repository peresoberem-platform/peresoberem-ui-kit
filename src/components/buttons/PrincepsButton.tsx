import { clsx } from "clsx";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./PrincepsButton.module.scss";

export type PrincepsButtonVariant = "main" | "attr" | "solution" | "half";
export type PrincepsButtonSize = "xl" | "l" | "m" | "s";

export interface PrincepsButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children"
> {
  variant?: PrincepsButtonVariant;
  size?: PrincepsButtonSize;
  children: ReactNode;
}

export const PrincepsButton = ({
  variant = "main",
  size = "xl",
  children,
  className,
  type = "button",
  ...rest
}: PrincepsButtonProps) => (
  <button
    type={type}
    className={clsx(
      styles.button,
      styles[`size-${size}`],
      variant === "half"
        ? styles[`widthHalf-${size}`]
        : styles[`widthFull-${size}`],
      styles[variant],
      className,
    )}
    {...rest}
  >
    {children}
  </button>
);
