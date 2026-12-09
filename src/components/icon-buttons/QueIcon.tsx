import { clsx } from 'clsx';
import type { ButtonHTMLAttributes } from 'react';
import { forwardRef } from 'react';

import { Icon } from '../../icons';

import { BaseIconButton } from './BaseIconButton';

import styles from './QueIcon.module.scss';

export type QueIconStyle = 'line' | 'stroke';

export interface QueIconProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  icon?: QueIconStyle;
}

export const QueIcon = forwardRef<HTMLButtonElement, QueIconProps>(function QueIcon(
  { icon = 'line', className, 'aria-label': ariaLabel = 'Вопрос', ...rest },
  ref,
) {
  return (
    <BaseIconButton
      ref={ref}
      className={clsx(styles.root, styles.stateBase, className)}
      aria-label={ariaLabel}
      glyphClassName={styles.glyph}
      glyph={<Icon.Que size={40} variant={icon} />}
      {...rest}
    />
  );
});
