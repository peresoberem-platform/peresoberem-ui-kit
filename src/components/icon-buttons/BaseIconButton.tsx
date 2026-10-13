import { clsx } from 'clsx';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';

import { BaseButton } from '../buttons/BaseButton';

import styles from './BaseIconButton.module.scss';

export type BaseIconButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  /** Обязателен: слов в кнопке нет, это её единственное доступное имя. */
  'aria-label': string;
  glyph: ReactNode;
  glyphClassName?: string;
};

/**
 * Основа иконочных кнопок: бокс задаёт конкретная кнопка, здесь — обёртка
 * глифа и требование доступного имени.
 *
 * Сам глиф всегда `aria-hidden`: иконку скринридер читать не должен,
 * имя кнопки даёт `aria-label`.
 */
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
