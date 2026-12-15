import { Button as ButtonPrimitive } from '@base-ui/react/button';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';
import { tv } from 'tailwind-variants';

import { buttonDisabledOutline, buttonPress, buttonReset } from '../../styles/button';

export type PrincepsButtonVariant = 'main' | 'attribute' | 'solution';

export interface PrincepsButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  variant?: PrincepsButtonVariant;
  halfSize?: boolean;
  children: ReactNode;
}

const princepsButton = tv({
  extend: buttonReset,
  base: [
    buttonDisabledOutline(),
    'box-border w-[180px] max-w-full min-w-0 overflow-hidden h-[25px] px-[10px]',
    'border-[1.5px] border-transparent rounded-small font-card text-[12px] font-medium leading-none uppercase whitespace-nowrap',
    'min-[480px]:w-[220px] min-[480px]:h-[30px] min-[480px]:text-[15px]',
    'min-[720px]:w-[260px] min-[720px]:h-[35px] min-[720px]:text-[18px]',
    'min-[1080px]:w-[340px] min-[1080px]:h-10 min-[1080px]:px-5 min-[1080px]:rounded-base min-[1080px]:text-[24px]',
  ],
  variants: {
    variant: {
      main: [buttonPress(), 'bg-general-yellow text-general-black'],
      attribute: [buttonPress(), 'bg-solution-light text-general-black'],
      solution: [buttonPress(), 'bg-general-blue text-general-black'],
    },
    halfSize: {
      true: [
        'w-[135px] h-[30px]',
        'min-[480px]:w-[160px] min-[480px]:h-[30px] min-[480px]:px-[10px] min-[480px]:rounded-small',
        'min-[720px]:w-[200px] min-[720px]:h-10 min-[720px]:px-5 min-[720px]:rounded-base',
        'min-[1080px]:w-[260px] min-[1080px]:h-10 min-[1080px]:px-5 min-[1080px]:rounded-base',
      ],
      false: '',
    },
  },
  defaultVariants: { variant: 'main', halfSize: false },
});

export const PrincepsButton = forwardRef<HTMLButtonElement, PrincepsButtonProps>(
  function PrincepsButton(
    { variant = 'main', halfSize = false, children, className, type = 'button', ...rest },
    ref,
  ) {
    return (
      <ButtonPrimitive
        ref={ref}
        type={type}
        className={princepsButton({ variant, halfSize, className })}
        {...rest}
      >
        {children}
      </ButtonPrimitive>
    );
  },
);
