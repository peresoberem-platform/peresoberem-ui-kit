import { clsx } from 'clsx';
import type { ButtonHTMLAttributes } from 'react';
import { forwardRef } from 'react';

import NoVisiblyIcon from '../../icons/NoVisibly';
import VisiblyIcon from '../../icons/Visibly';

import { BaseIconButton } from './BaseIconButton';

import styles from './VisibilityCircleButton.module.scss';

export interface VisibilityCircleButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  visible?: boolean;
}

export const VisibilityCircleButton = forwardRef<HTMLButtonElement, VisibilityCircleButtonProps>(
  function VisibilityCircleButton(
    { visible = true, className, 'aria-label': ariaLabel, 'aria-pressed': ariaPressed, ...rest },
    ref,
  ) {
    const Glyph = visible ? VisiblyIcon : NoVisiblyIcon;
    const defaultLabel = visible ? 'Скрыть' : 'Показать';

    return (
      <BaseIconButton
        ref={ref}
        className={clsx(styles.root, className)}
        aria-label={ariaLabel ?? defaultLabel}
        aria-pressed={ariaPressed ?? visible}
        glyphClassName={styles.glyph}
        glyph={<Glyph />}
        {...rest}
      />
    );
  },
);
