import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';

import styles from './CardText.module.css';

export type CardTextVariant =
  | 'titleL'
  | 'titleM'
  | 'titleS'
  | 'variant'
  | 'placeholderLight'
  | 'placeholderBold'
  | 'textProblem'
  | 'textProblemCompact'
  | 'textAttribute';

export const CARD_TEXT_VARIANTS: CardTextVariant[] = [
  'titleL',
  'titleM',
  'titleS',
  'variant',
  'placeholderLight',
  'placeholderBold',
  'textProblem',
  'textProblemCompact',
  'textAttribute',
];

const variantClass: Record<CardTextVariant, string> = {
  titleL: styles.titleL,
  titleM: styles.titleM,
  titleS: styles.titleS,
  variant: styles.variant,
  placeholderLight: styles.placeholderLight,
  placeholderBold: styles.placeholderBold,
  textProblem: styles.textProblem,
  textProblemCompact: styles.textProblemCompact,
  textAttribute: styles.textAttribute,
};

export type CardTextProps = {
  variant: CardTextVariant;
  /** По умолчанию `p`; для заголовков можно `as="h2"` и т.д. */
  as?: ElementType;
  className?: string;
  children?: ReactNode;
  /** Многострочное обрезание (`-webkit-line-clamp`) */
  lineClamp?: number;
} & Omit<HTMLAttributes<HTMLElement>, 'color'>;

/** Класс для выделенного слова внутри `variant="textAttribute"` (макет 4612:86539). */
export const cardTextAttributeEmphasis = styles.attributeEmphasis;

/**
 * Варианты текста для карточек (Figma: Title L/M/S, Variant, Placeholder Light/Bold, Text/Problem, Text/Attribute).
 * Шрифт: `var(--font-card)` в `index.css`.
 */
export const CardText = forwardRef<HTMLElement, CardTextProps>(function CardText(
  { variant, as: Component = 'p', className, children, lineClamp, style, ...rest },
  ref,
) {
  const clampStyle =
    lineClamp !== undefined
      ? { ...style, WebkitLineClamp: lineClamp, display: '-webkit-box', WebkitBoxOrient: 'vertical' as const }
      : style;

  return (
    <Component
      ref={ref as never}
      className={[
        styles.root,
        variantClass[variant],
        lineClamp !== undefined ? styles.lineClamp : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={clampStyle}
      {...rest}
    >
      {children}
    </Component>
  );
});
