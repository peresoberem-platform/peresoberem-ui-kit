import { clsx } from 'clsx';
import type { ButtonHTMLAttributes } from 'react';
import { forwardRef } from 'react';

import { Icon } from '../../icons';

import { BaseIconButton } from './BaseIconButton';

import styles from './ArrowBackCircleButton.module.scss';

export type ArrowBackCircleTone = 'emerald' | 'yellow';

export type ArrowBackCircleVariant = 'full' | 'stroke';

const variantClass: Record<
  ArrowBackCircleVariant,
  Record<ArrowBackCircleTone, string>
> = {
  full: {
    emerald: styles.fullEmerald,
    yellow: styles.fullYellow,
  },
  stroke: {
    emerald: styles.strokeEmerald,
    yellow: styles.strokeYellow,
  },
};

export interface ArrowBackCircleButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  tone?: ArrowBackCircleTone;
  variant?: ArrowBackCircleVariant;
}

export const ArrowBackCircleButton = forwardRef<HTMLButtonElement, ArrowBackCircleButtonProps>(
  function ArrowBackCircleButton(
    { tone = 'emerald', variant = 'full', className, 'aria-label': ariaLabel = 'Назад', ...rest },
    ref,
  ) {
    return (
      <BaseIconButton
        ref={ref}
        className={clsx(styles.root, variantClass[variant][tone], className)}
        aria-label={ariaLabel}
        glyphClassName={styles.glyph}
        glyph={<Icon.ArrowBack size={40} variant="line" />}
        {...rest}
      />
    );
  },
);
