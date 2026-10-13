import type { ButtonHTMLAttributes } from 'react';
import { forwardRef } from 'react';

export type BaseButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export const BaseButton = forwardRef<HTMLButtonElement, BaseButtonProps>(function BaseButton(
  { type = 'button', ...rest },
  ref,
) {
  return <button ref={ref} type={type} {...rest} />;
});
