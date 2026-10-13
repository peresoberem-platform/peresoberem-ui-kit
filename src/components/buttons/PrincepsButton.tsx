import { clsx } from "clsx";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { forwardRef } from "react";

import { BaseButton } from "./BaseButton";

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

export const PrincepsButton = forwardRef<HTMLButtonElement, PrincepsButtonProps>(
  function PrincepsButton({ variant = "main", size = "xl", children, className, ...rest }, ref) {
    return (
      <BaseButton
        ref={ref}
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
      </BaseButton>
    );
  },
);
