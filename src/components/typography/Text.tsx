import type { AnchorHTMLAttributes, ElementType, HTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';

import styles from './Text.module.css';

export type TextVariant =
  | 'titleBase'
  | 'titleAccent'
  | 'titleUp'
  | 'text'
  | 'notes'
  | 'userProfile'
  | 'date'
  | 'modalBody'
  | 'modalTitle'
  | 'link'
  | 'linksMenu';

export const TEXT_VARIANTS: TextVariant[] = [
  'titleBase',
  'titleAccent',
  'titleUp',
  'text',
  'notes',
  'userProfile',
  'date',
  'modalBody',
  'modalTitle',
  'link',
  'linksMenu',
];

export type TextAlign = 'start' | 'center';

const variantClass: Record<TextVariant, string> = {
  titleBase: styles.titleBase,
  titleAccent: styles.titleAccent,
  titleUp: styles.titleUp,
  text: styles.text,
  notes: styles.notes,
  userProfile: styles.userProfile,
  date: styles.date,
  modalBody: styles.modalBody,
  modalTitle: styles.modalTitle,
  link: styles.link,
  linksMenu: styles.linksMenu,
};

const defaultAlign: Record<TextVariant, TextAlign> = {
  titleBase: 'center',
  titleAccent: 'center',
  titleUp: 'center',
  text: 'start',
  notes: 'start',
  userProfile: 'center',
  date: 'start',
  modalBody: 'center',
  modalTitle: 'center',
  link: 'center',
  linksMenu: 'start',
};

const defaultAs: Partial<Record<TextVariant, ElementType>> = {
  titleUp: 'div',
  date: 'span',
  link: 'a',
  linksMenu: 'a',
};

const modalVariants = new Set<TextVariant>(['modalBody', 'modalTitle', 'link']);

const alignClass: Record<TextAlign, string> = {
  start: styles.alignStart,
  center: styles.alignCenter,
};

export type TextProps = {
  variant: TextVariant;
  as?: ElementType;
  align?: TextAlign;
  /** Для `modalTitle` — перенос длинных строк */
  wrap?: boolean;
  className?: string;
  children?: ReactNode;
  lineClamp?: number;
  href?: AnchorHTMLAttributes<HTMLAnchorElement>['href'];
  target?: AnchorHTMLAttributes<HTMLAnchorElement>['target'];
  rel?: AnchorHTMLAttributes<HTMLAnchorElement>['rel'];
} & Omit<HTMLAttributes<HTMLElement>, 'color'>;

/**
 * Сервисная типографика и текст модалок (Figma: Servise + Modal windows).
 * Текст карточек — отдельный компонент `CardText`.
 */
export const Text = forwardRef<HTMLElement, TextProps>(function Text(
  { variant, as, align, wrap, className, children, lineClamp, style, ...rest },
  ref,
) {
  const Component = as ?? defaultAs[variant] ?? 'p';
  const resolvedAlign = align ?? defaultAlign[variant];
  const isTitleUp = variant === 'titleUp';
  const isModal = modalVariants.has(variant);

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
        isModal && styles.fullWidth,
        !isTitleUp && alignClass[resolvedAlign],
        variant === 'modalTitle' && wrap && styles.modalTitleWrap,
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
