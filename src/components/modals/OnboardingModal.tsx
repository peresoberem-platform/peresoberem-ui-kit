import type { ReactNode } from 'react';

import { AnswerButton } from '../buttons/AnswerButton';
import { CloseCircleButton } from '../icon-buttons/CloseCircleButton';

import styles from './OnboardingModal.module.css';

export type OnboardingModalVariant = 'content' | 'complete';

export const ONBOARDING_MODAL_VARIANTS: OnboardingModalVariant[] = ['content', 'complete'];

export type OnboardingModalProps = {
  /** `content` — шаг с текстом/медиа и «Ок»; `complete` — выход из онбординга (Нет / Да) */
  variant: OnboardingModalVariant;
  className?: string;
  /** Только для `content` */
  title?: ReactNode;
  description?: ReactNode;
  /** Картинка или произвольный блок под текстом */
  media?: ReactNode;
  /** Только для `complete` */
  message?: ReactNode;
  /** Произвольный контент вместо title/description/media или message */
  children?: ReactNode;
  onClose?: () => void;
  onOk?: () => void;
  onNo?: () => void;
  onYes?: () => void;
  okLabel?: string;
  noLabel?: string;
  yesLabel?: string;
  /** Показать крестик (по умолчанию только у `content`) */
  showClose?: boolean;
  role?: string;
};

/**
 * Модалка онбординга (Figma: Onboarding, 4895:19812 / 4895:19813).
 */
export const OnboardingModal = ({
  variant,
  className,
  title,
  description,
  media,
  message,
  children,
  onClose,
  onOk,
  onNo,
  onYes,
  okLabel = 'Ок',
  noLabel = 'Нет',
  yesLabel = 'Да',
  showClose,
  role = 'dialog',
}: OnboardingModalProps) => {
  const isContent = variant === 'content';
  const showCloseButton = showClose ?? isContent;

  const variantClass = isContent ? styles.variantContent : styles.variantComplete;

  return (
    <div
      className={[styles.root, variantClass, className].filter(Boolean).join(' ')}
      role={role}
      aria-modal="true"
    >
      {showCloseButton && (
        <CloseCircleButton
          className={styles.close}
          variant="default"
          onClick={onClose}
        />
      )}

      {children != null ? (
        children
      ) : isContent ? (
        <div className={styles.body}>
          {title != null && <h2 className={styles.title}>{title}</h2>}
          {description != null && <p className={styles.description}>{description}</p>}
          {media != null &&
            (typeof media === 'string' ? (
              <img className={styles.media} src={media} alt="" />
            ) : (
              <div className={styles.mediaSlot}>{media}</div>
            ))}
        </div>
      ) : (
        message != null && <p className={styles.message}>{message}</p>
      )}

      {isContent ? (
        <div className={styles.actionsSingle}>
          <AnswerButton
            background="color"
            variant="ok"
            size="big"
            label={okLabel}
            onClick={onOk}
          />
        </div>
      ) : (
        <div className={styles.actions}>
          <AnswerButton
            background="color"
            variant="no"
            size="big"
            label={noLabel}
            onClick={onNo}
          />
          <AnswerButton
            background="color"
            variant="ok"
            size="big"
            label={yesLabel}
            onClick={onYes}
          />
        </div>
      )}
    </div>
  );
};

export const onboardingModalPresets = {
  content: {
    variant: 'content' as const,
    title: 'Заголовок или первая строчка окна онбоардинга',
    description: 'Здесь должен быть текст онбординга в несколько строчек.',
    media:
      'https://www.figma.com/api/mcp/asset/5c4e482d-2fea-44fa-b1ca-aa266368405b',
    onClose: () => undefined,
    onOk: () => undefined,
  },
  complete: {
    variant: 'complete' as const,
    message: 'Хотите выйти из режиме онбоардинга?',
    onNo: () => undefined,
    onYes: () => undefined,
  },
} as const;
