import { IconClose40PxLine } from '../../icons';

import styles from './CloseCircleButton.module.css';

/** `default` — светлый фон; `touched` — жёлтый (макет 4752:18453). */
export type CloseCircleButtonVariant = 'default' | 'touched';

const variantClass: Record<CloseCircleButtonVariant, string> = {
  default: styles.default,
  touched: styles.touched,
};

export interface CloseCircleButtonProps {
  variant?: CloseCircleButtonVariant;
  className?: string;
  disabled?: boolean;
  title?: string;
  'aria-label'?: string;
  onClick?: () => void;
}

/**
 * Круглая кнопка закрытия 40px — `Name=Close, Size=40 px, Type=Line`.
 * Hover: inset `--color-general-black-25` + слой `--color-general-white-25` (как VisibilityCircleButton).
 */
export const CloseCircleButton = ({
  variant = 'default',
  className,
  disabled,
  title,
  'aria-label': ariaLabel = 'Закрыть',
  onClick,
}: CloseCircleButtonProps) => {
  return (
    <button
      type="button"
      className={[styles.root, variantClass[variant], className].filter(Boolean).join(' ')}
      disabled={disabled}
      title={title}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      <span className={styles.glyph}>
        <IconClose40PxLine width={40} height={40} aria-hidden />
      </span>
    </button>
  );
};
