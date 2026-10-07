import { clsx } from 'clsx';
import { IconNoVisibly40PxLine, IconVisibly40PxLine } from '../../icons';

import styles from './VisibilityCircleButton.module.scss';

export interface VisibilityCircleButtonProps {
  /** `true` — глаз открыт (Visibly), `false` — перечёркнут (No visibly) */
  visible?: boolean;
  className?: string;
  disabled?: boolean;
  title?: string;
  'aria-label'?: string;
  'aria-pressed'?: boolean | 'true' | 'false' | 'mixed';
  onClick?: () => void;
}

/**
 * Круглая кнопка видимости 40px — `Name=Visibly` / `No visibly`, Type=Line.
 * Hover: inset `--color-general-black-25` + слой `--color-general-white-25` (макет 4753:18978 … 19013).
 */
export const VisibilityCircleButton = ({
  visible = true,
  className,
  disabled,
  title,
  'aria-label': ariaLabel,
  'aria-pressed': ariaPressed,
  onClick,
}: VisibilityCircleButtonProps) => {
  const Icon = visible ? IconVisibly40PxLine : IconNoVisibly40PxLine;
  const defaultLabel = visible ? 'Скрыть' : 'Показать';

  return (
    <button
      type="button"
      className={clsx(styles.root, className)}
      disabled={disabled}
      title={title}
      aria-label={ariaLabel ?? defaultLabel}
      aria-pressed={ariaPressed ?? visible}
      onClick={onClick}
    >
      <span className={styles.glyph}>
        <Icon width={40} height={40} aria-hidden />
      </span>
    </button>
  );
};
