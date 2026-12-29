import { Button as ButtonPrimitive } from '@base-ui/react/button';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';
import { tv } from '../../styles/tv';

import { buttonDisabledOutline, buttonPress, buttonReset } from '../../styles/buttonBase.styles';
import type { SurfaceRadius } from '../Inputs/IconButton';

export type PrincepsButtonVariant = 'main' | 'attribute' | 'solution';

export interface PrincepsButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  variant?: PrincepsButtonVariant;
  halfSize?: boolean;
  radius?: SurfaceRadius;
  children: ReactNode;
}

const princepsButton = tv({
  extend: buttonReset,
  base: [
    buttonDisabledOutline(),
    'box-border w-[180px] max-w-full min-w-0 overflow-hidden h-[25px] px-2',
    'border-[1.5px] border-transparent font-sans text-12 font-medium leading-none uppercase whitespace-nowrap',
    'min-[480px]:w-[220px] min-[480px]:h-[30px] min-[480px]:text-15',
    'min-[720px]:w-[260px] min-[720px]:h-[35px] min-[720px]:text-18',
    'min-[1080px]:w-[340px] min-[1080px]:h-8 min-[1080px]:px-4 min-[1080px]:text-24',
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
        'min-[480px]:w-[160px] min-[480px]:h-[30px] min-[480px]:px-2',
        'min-[720px]:w-[200px] min-[720px]:h-8 min-[720px]:px-4',
        'min-[1080px]:w-[260px] min-[1080px]:h-8 min-[1080px]:px-4',
      ],
      false: '',
    },
    viewportCorners: {
      true: 'rounded-small min-[1080px]:rounded-base',
      false: '',
    },
    radius: {
      small: 'rounded-small',
      base: 'rounded-base',
      large: 'rounded-large',
      circle: 'rounded-full',
    },
  },
  compoundVariants: [
    {
      halfSize: true,
      viewportCorners: true,
      class: 'min-[480px]:rounded-small min-[720px]:rounded-base min-[1080px]:rounded-base',
    },
  ],
  defaultVariants: { variant: 'main', halfSize: false, viewportCorners: true },
});

/** @deprecated Используйте Button. */
export const PrincepsButton = forwardRef<HTMLButtonElement, PrincepsButtonProps>(
  function PrincepsButton(
    { variant = 'main', halfSize = false, radius, children, className, type = 'button', ...rest },
    ref,
  ) {
    return (
      <ButtonPrimitive
        ref={ref}
        type={type}
        className={princepsButton({
          variant,
          halfSize,
          viewportCorners: radius == null,
          ...(radius != null ? { radius } : {}),
          className,
        })}
        {...rest}
      >
        {children}
      </ButtonPrimitive>
    );
  },
);
