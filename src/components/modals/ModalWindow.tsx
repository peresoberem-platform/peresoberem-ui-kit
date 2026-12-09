import type { ReactNode } from 'react';
import { clsx } from 'clsx';

import { AnswerButton, type AnswerButtonProps } from '../buttons/AnswerButton';
import { Text } from '../typography/Text';

import styles from './ModalWindow.module.scss';

export type ModalWindowButtonVariant = AnswerButtonProps['variant'];

export type ModalWindowButton = {
  label: string;
  variant?: ModalWindowButtonVariant;
  onClick?: () => void;
  disabled?: boolean;
};

export type ModalWindowLink = {
  href: string;

  label?: string;
  target?: string;
  rel?: string;
};

export type ModalWindowProps = {
  className?: string;

  text?: ReactNode;

  title?: ReactNode;

  textAfter?: ReactNode;

  suffix?: ReactNode;
  link?: ModalWindowLink;

  buttons?: readonly ModalWindowButton[];

  buttonsWrap?: boolean;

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
        {text != null && <Text variant="modalBody">{text}</Text>}
        {title != null && (
          <Text variant="modalTitle" wrap>
            {title}
          </Text>
        )}
        {textAfter != null && <Text variant="modalBody">{textAfter}</Text>}
      </div>
    );
  }

  if (!hasGroup) {
    if (text == null) return null;
    return (
      <div className={styles.content}>
        <Text variant="modalBody">{text}</Text>
      </div>
    );
  }

  return (
    <div className={[styles.content, styles.contentGroup].join(' ')}>
      {text != null && <Text variant="modalBody">{text}</Text>}
      {title != null && <Text variant="modalTitle">{title}</Text>}
      {link != null && (
        <Text variant="link" href={link.href} target={link.target ?? '_blank'} rel={link.rel ?? 'noopener noreferrer'}>
          {link.label ?? link.href}
        </Text>
      )}
      {suffix != null && <Text variant="modalTitle">{suffix}</Text>}
    </div>
  );
}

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
              size="s"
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
