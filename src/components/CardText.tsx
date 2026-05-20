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

export type CardTextAlign = 'start' | 'center';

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

const defaultAlign: Record<CardTextVariant, CardTextAlign> = {
  titleL: 'center',
  titleM: 'center',
  titleS: 'center',
  variant: 'start',
  placeholderLight: 'start',
  placeholderBold: 'start',
  textProblem: 'start',
  textProblemCompact: 'start',
  textAttribute: 'start',
};

const alignClass: Record<CardTextAlign, string> = {
  start: styles.alignStart,
  center: styles.alignCenter,
};

export type CardTextProps = {
  variant: CardTextVariant;
  as?: ElementType;
  align?: CardTextAlign;
  className?: string;
  children?: ReactNode;
  lineClamp?: number;
} & Omit<HTMLAttributes<HTMLElement>, 'color'>;

/** Выделение слова внутри `variant="textAttribute"` (Figma: 4612:86539). */
export const cardTextAttributeEmphasis = styles.attributeEmphasis;

/**
 * Текст карточек (Figma: Title L/M/S, Variant, Placeholder, Text/Problem, Text/Attribute).
 */
export const CardText = forwardRef<HTMLElement, CardTextProps>(function CardText(
  { variant, as: Component = 'p', align, className, children, lineClamp, style, ...rest },
  ref,
) {
  const resolvedAlign = align ?? defaultAlign[variant];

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
        alignClass[resolvedAlign],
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
