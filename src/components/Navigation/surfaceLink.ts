import type { KeyboardEvent, MouseEvent } from 'react';

export function blockDisabledActivation(disabled: boolean) {
  return {
    'aria-disabled': disabled || undefined,
    onClick: (event: MouseEvent<HTMLElement>) => {
      if (disabled) event.preventDefault();
    },
    onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
      if (disabled && (event.key === 'Enter' || event.key === ' ')) event.preventDefault();
    },
  };
}

export const linkHover =
  'hover:not-aria-disabled:shadow-press aria-disabled:cursor-not-allowed aria-disabled:shadow-none';
