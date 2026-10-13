import { clsx } from 'clsx';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';

import { BaseButton } from '../buttons/BaseButton';

import styles from './BaseIconButton.module.scss';

export type BaseIconButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  'aria-label': string;
  glyph: ReactNode;
  glyphClassName?: string;
};

export const BaseIconButton = forwardRef<HTMLButtonElement, BaseIconButtonProps>(
  function BaseIconButton({ glyph, glyphClassName, ...rest }, ref) {
    return (
      <BaseButton ref={ref} {...rest}>
        <span className={clsx(styles.glyph, glyphClassName)} aria-hidden>
          {glyph}
        </span>
      </BaseButton>
    );
  },
);
