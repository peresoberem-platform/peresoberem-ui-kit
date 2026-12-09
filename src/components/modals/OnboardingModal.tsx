import type { ReactNode } from 'react';
import { clsx } from 'clsx';

import { AnswerButton } from '../buttons/AnswerButton';
import { CloseCircleButton } from '../icon-buttons/CloseCircleButton';

import styles from './OnboardingModal.module.scss';

export type OnboardingModalVariant = 'content' | 'complete';

export const ONBOARDING_MODAL_VARIANTS: OnboardingModalVariant[] = ['content', 'complete'];

export type OnboardingModalProps = {
  variant: OnboardingModalVariant;
  className?: string;

  title?: ReactNode;
  description?: ReactNode;

  media?: ReactNode;

  message?: ReactNode;

  children?: ReactNode;
  onClose?: () => void;
  onOk?: () => void;
  onNo?: () => void;
  onYes?: () => void;
  okLabel?: string;
  noLabel?: string;
  yesLabel?: string;

  showClose?: boolean;
  role?: string;
};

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
      className={clsx(styles.root, variantClass, className)}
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
          <AnswerButton background="color" variant="ok" size="l" onClick={onOk}>
            {okLabel}
          </AnswerButton>
        </div>
      ) : (
        <div className={styles.actions}>
          <AnswerButton background="color" variant="no" size="l" onClick={onNo}>
            {noLabel}
          </AnswerButton>
          <AnswerButton background="color" variant="ok" size="l" onClick={onYes}>
            {yesLabel}
          </AnswerButton>
        </div>
      )}
    </div>
  );
};
