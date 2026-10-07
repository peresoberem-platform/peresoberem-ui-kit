import { clsx } from 'clsx';
import type { AnchorHTMLAttributes, ElementType, HTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';

import { CardText, type CardTextProps, type CardTextVariant } from '../cards/CardText';

import styles from './Text.module.scss';

// ─── Service Text internals ───────────────────────────────────────────────────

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
  | 'linksMenu'
  | 'linksAccent'
  | 'linksTitle'
  | 'pageTitlesBase'
  | 'pageTitlesLight'
  | 'buttonsBasicS';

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
  'linksAccent',
  'linksTitle',
  'pageTitlesBase',
  'pageTitlesLight',
  'buttonsBasicS',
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
  linksAccent: styles.linksAccent,
  linksTitle: styles.linksTitle,
  pageTitlesBase: styles.pageTitlesBase,
  pageTitlesLight: styles.pageTitlesLight,
  buttonsBasicS: styles.buttonsBasicS,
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
  linksAccent: 'center',
  linksTitle: 'center',
  pageTitlesBase: 'start',
  pageTitlesLight: 'start',
  buttonsBasicS: 'start',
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

export type ServiceTextProps = {
  variant: TextVariant;
  as?: ElementType;
  align?: TextAlign;
  /** Перенос строк для `modalTitle` */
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

// ─── Factories ────────────────────────────────────────────────────────────────

type ServiceLeafProps = Omit<ServiceTextProps, 'variant'>;
type ContentsLeafProps = Omit<CardTextProps, 'variant'>;

function makeService(variant: TextVariant, displayName: string) {
  const Comp = forwardRef<HTMLElement, ServiceLeafProps>((props, ref) => (
    <ServiceText ref={ref} variant={variant} {...props} />
  ));
  Comp.displayName = displayName;
  return Comp;
}

function makeContents(variant: CardTextVariant, displayName: string) {
  const Comp = forwardRef<HTMLElement, ContentsLeafProps>((props, ref) => (
    <CardText ref={ref} variant={variant} {...props} />
  ));
  Comp.displayName = displayName;
  return Comp;
}

// ─── Text namespace ───────────────────────────────────────────────────────────

export const Text = {
  Contents: {
    Title: {
      L: makeContents('titleL', 'Text.Contents.Title.L'),
      M: makeContents('titleM', 'Text.Contents.Title.M'),
      S: makeContents('titleS', 'Text.Contents.Title.S'),
    },
    Text: {
      Problem:        makeContents('textProblem',        'Text.Contents.Text.Problem'),
      ProblemCompact: makeContents('textProblemCompact', 'Text.Contents.Text.ProblemCompact'),
      Attribute:      makeContents('textAttribute',      'Text.Contents.Text.Attribute'),
    },
    Variant:     makeContents('variant',          'Text.Contents.Variant'),
    Placeholder: {
      Light: makeContents('placeholderLight', 'Text.Contents.Placeholder.Light'),
      Bold:  makeContents('placeholderBold',  'Text.Contents.Placeholder.Bold'),
    },
  },

  Service: {
    Title: {
      Base:   makeService('titleBase',   'Text.Service.Title.Base'),
      Accent: makeService('titleAccent', 'Text.Service.Title.Accent'),
      Up:     makeService('titleUp',     'Text.Service.Title.Up'),
    },
    Text:        makeService('text',        'Text.Service.Text'),
    Notes:       makeService('notes',       'Text.Service.Notes'),
    UserProfile: makeService('userProfile', 'Text.Service.UserProfile'),
    Date:        makeService('date',        'Text.Service.Date'),
    Link:      makeService('link',      'Text.Service.Link'),
    LinksMenu: makeService('linksMenu', 'Text.Service.LinksMenu'),
  },

  Modal: {
    Body:  makeService('modalBody',  'Text.Modal.Body'),
    Title: makeService('modalTitle', 'Text.Modal.Title'),
  },

  PageTitles: {
    Base:  makeService('pageTitlesBase',  'Text.PageTitles.Base'),
    Light: makeService('pageTitlesLight', 'Text.PageTitles.Light'),
  },

  Links: {
    Accent: makeService('linksAccent', 'Text.Links.Accent'),
    Title:  makeService('linksTitle',  'Text.Links.Title'),
  },

  Buttons: {
    Basic: {
      S: makeService('buttonsBasicS', 'Text.Buttons.Basic.S'),
    },
  },
};

// ─── Re-exports for backward compatibility ────────────────────────────────────

export { CardText, type CardTextProps, type CardTextVariant } from '../cards/CardText';
