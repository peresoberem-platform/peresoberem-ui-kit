import type { ReactNode } from 'react';
import { clsx } from 'clsx';

import { AnswerButton, type AnswerButtonProps } from '../buttons/AnswerButton';
import { Text } from '../typography/Text';

import styles from './ModalWindow.module.css';

export type ModalWindowButtonVariant = AnswerButtonProps['variant'];

export type ModalWindowButton = {
  label: string;
  variant?: ModalWindowButtonVariant;
  onClick?: () => void;
  disabled?: boolean;
};

export type ModalWindowLink = {
  href: string;
  /** Текст ссылки; по умолчанию — `href` */
  label?: string;
  target?: string;
  rel?: string;
};

export type ModalWindowProps = {
  className?: string;
  /** Основной текст (light, по центру) */
  text?: ReactNode;
  /** Выделенный заголовок между частями текста */
  title?: ReactNode;
  /** Текст после заголовка (вариант «три текста») */
  textAfter?: ReactNode;
  /** Суффикс внизу блока контента, напр. «?» */
  suffix?: ReactNode;
  link?: ModalWindowLink;
  /** Кнопки действий; порядок в массиве = порядок в макете */
  buttons?: ModalWindowButton[];
  /**
   * Перенос кнопок (как в макете «Choose»).
   * На экранах ≥768px включается автоматически при ≥3 кнопках.
   */
  buttonsWrap?: boolean;
  /** Произвольный контент вместо text/title/link */
  children?: ReactNode;
  role?: string;
};

function ModalWindowContent({
  text,
  title,
  textAfter,
  link,
  suffix,
  children,
}: Pick<
  ModalWindowProps,
  'text' | 'title' | 'textAfter' | 'link' | 'suffix' | 'children'
>) {
  if (children != null) {
    return <div className={styles.content}>{children}</div>;
  }

  const hasThreeLines = textAfter != null;
  const hasGroup = title != null || link != null || suffix != null;

  if (hasThreeLines) {
    const hasContent = text != null || title != null || textAfter != null;
    if (!hasContent) return null;

    return (
      <div className={styles.content}>
        {text != null && <Text.Modal.Body>{text}</Text.Modal.Body>}
        {title != null && (
          <Text.Modal.Title wrap>
            {title}
          </Text.Modal.Title>
        )}
        {textAfter != null && <Text.Modal.Body>{textAfter}</Text.Modal.Body>}
      </div>
    );
  }

  if (!hasGroup) {
    if (text == null) return null;
    return (
      <div className={styles.content}>
        <Text.Modal.Body>{text}</Text.Modal.Body>
      </div>
    );
  }

  return (
    <div className={[styles.content, styles.contentGroup].join(' ')}>
      {text != null && <Text.Modal.Body>{text}</Text.Modal.Body>}
      {title != null && <Text.Modal.Title>{title}</Text.Modal.Title>}
      {link != null && (
        <Text.Service.Link href={link.href} target={link.target ?? '_blank'} rel={link.rel ?? 'noopener noreferrer'}>
          {link.label ?? link.href}
        </Text.Service.Link>
      )}
      {suffix != null && <Text.Modal.Title>{suffix}</Text.Modal.Title>}
    </div>
  );
}

/**
 * Модальное окно (Figma: Modal windows).
 * Ширина по viewport: 160px (мобилка) → 260px (≥768px) → 340px (≥1280px).
 */
export const ModalWindow = ({
  className,
  text,
  title,
  textAfter,
  suffix,
  link,
  buttons = [],
  buttonsWrap,
  children,
  role = 'dialog',
}: ModalWindowProps) => {
  const useWrap = buttonsWrap ?? buttons.length >= 3;
  const actionsClass = clsx(styles.actions, useWrap && styles.actionsWrap);

  return (
    <div className={clsx(styles.root, className)} role={role}>
      <ModalWindowContent
        text={text}
        title={title}
        textAfter={textAfter}
        link={link}
        suffix={suffix}
      >
        {children}
      </ModalWindowContent>

      {buttons.length > 0 && (
        <div className={actionsClass}>
          {buttons.map((button, index) => (
            <AnswerButton
              key={`${button.label}-${index}`}
              size="small"
              variant={button.variant ?? 'ok'}
              className={styles.actionButton}
              onClick={button.onClick}
              disabled={button.disabled}
            >
              {button.label}
            </AnswerButton>
          ))}
        </div>
      )}
    </div>
  );
};

/** Пресеты из Figma для Storybook и быстрого старта */
export const modalWindowPresets = {
  oneText: {
    text: (
      <>
        Уверены ли вы
        <br />
        в том, что хотите совершить это действие?
      </>
    ),
    buttons: [
      { label: 'Нет', variant: 'no' as const },
      { label: 'Да', variant: 'ok' as const },
    ],
  },
  textWithTitle: {
    text: (
      <>
        Уверены ли вы
        <br />
        в том, что хотите изменить конкретную вещь
      </>
    ),
    title: 'Проблема дворов',
    suffix: '?',
    buttons: [
      { label: 'Нет', variant: 'no' as const },
      { label: 'Да', variant: 'ok' as const },
    ],
  },
  textWithLink: {
    text: (
      <>
        Уверены ли вы
        <br />
        в том, что хотите что-то сделать с ссылкой
      </>
    ),
    link: {
      href: 'https://mi.peresoberem.org/#/problems/3/#attr5',
    },
    suffix: '?',
    buttons: [
      { label: 'Нет', variant: 'no' as const },
      { label: 'Да', variant: 'ok' as const },
    ],
  },
  ok: {
    text: 'У вас что-то случилось',
    buttons: [{ label: 'Ок', variant: 'ok' as const }],
  },
  choose: {
    text: 'Вам нравится действие А или действие Б?',
    buttonsWrap: true,
    buttons: [
      { label: 'Действие А', variant: 'skip' as const },
      { label: 'Действие Б', variant: 'ok' as const },
    ],
  },
  threeText: {
    text: 'Хотите ли с вещью',
    title: 'Проблема дворов',
    textAfter: 'что-нибудь сделать?',
    buttons: [
      { label: 'Нет', variant: 'no' as const },
      { label: 'Да', variant: 'ok' as const },
    ],
  },
  imperative: {
    text: 'Возьмите элемент',
    title: 'Проблема дворов',
    textAfter: 'И сделайте с ним что-нибудь',
    buttons: [
      { label: 'Пройти', variant: 'skip' as const },
      { label: 'Да', variant: 'ok' as const },
    ],
  },
} as const;
