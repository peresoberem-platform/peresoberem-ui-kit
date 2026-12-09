import { clsx } from 'clsx';
import type { AnchorHTMLAttributes, ElementType, HTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';

import { CardText, type CardTextProps, type CardTextVariant } from '../cards/CardText';

import styles from './Text.module.scss';

type ServiceVariant =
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
  | 'linksMenu'
  | 'linksAccent'
  | 'linksTitle'
  | 'pageTitlesBase'
  | 'pageTitlesLight'
  | 'buttonsBasicS';

export type TextAlign = 'start' | 'center';

const variantClass: Record<ServiceVariant, string> = {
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
  linksAccent: styles.linksAccent,
  linksTitle: styles.linksTitle,
  pageTitlesBase: styles.pageTitlesBase,
  pageTitlesLight: styles.pageTitlesLight,
  buttonsBasicS: styles.buttonsBasicS,
};

const defaultAlign: Record<ServiceVariant, TextAlign> = {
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
  linksAccent: 'center',
  linksTitle: 'center',
  pageTitlesBase: 'start',
  pageTitlesLight: 'start',
  buttonsBasicS: 'start',
};

const defaultAs: Partial<Record<ServiceVariant, ElementType>> = {
  titleUp: 'div',
  date: 'span',
  link: 'a',
  linksMenu: 'a',
};

const modalVariants = new Set<ServiceVariant>(['modalBody', 'modalTitle', 'link']);

const alignClass: Record<TextAlign, string> = {
  start: styles.alignStart,
  center: styles.alignCenter,
};

export type ServiceTextProps = {
  variant: ServiceVariant;
  as?: ElementType;
  align?: TextAlign;

  wrap?: boolean;
  className?: string;
  children?: ReactNode;
  lineClamp?: number;
  href?: AnchorHTMLAttributes<HTMLAnchorElement>['href'];
  target?: AnchorHTMLAttributes<HTMLAnchorElement>['target'];
  rel?: AnchorHTMLAttributes<HTMLAnchorElement>['rel'];
} & Omit<HTMLAttributes<HTMLElement>, 'color'>;

const ServiceText = forwardRef<HTMLElement, ServiceTextProps>(function ServiceText(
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
      className={clsx(
        styles.root,
        variantClass[variant],
        isModal && styles.fullWidth,
        !isTitleUp && alignClass[resolvedAlign],
        variant === 'modalTitle' && wrap && styles.modalTitleWrap,
        lineClamp !== undefined && styles.lineClamp,
        className,
      )}
      style={clampStyle}
      {...rest}
    >
      {children}
    </Component>
  );
});

const cardVariants = new Set<CardTextVariant>([
  'titleL',
  'titleM',
  'titleS',
  'variant',
  'placeholderLight',
  'placeholderBold',
  'textProblem',
  'textProblemCompact',
  'textAttribute',
]);

export type TextVariant = ServiceVariant | CardTextVariant;

export type TextProps = Omit<ServiceTextProps, 'variant'> &
  Omit<CardTextProps, 'variant'> & { variant: TextVariant };

export const TEXT_VARIANTS: TextVariant[] = [
  ...cardVariants,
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
  'linksAccent',
  'linksTitle',
  'pageTitlesBase',
  'pageTitlesLight',
  'buttonsBasicS',
];

export const Text = forwardRef<HTMLElement, TextProps>(function Text({ variant, ...props }, ref) {
  if (cardVariants.has(variant as CardTextVariant)) {
    return <CardText ref={ref} variant={variant as CardTextVariant} {...props} />;
  }

  return <ServiceText ref={ref} variant={variant as ServiceVariant} {...props} />;
});
