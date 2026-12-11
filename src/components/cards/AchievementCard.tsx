import { clsx } from 'clsx';
import type { HTMLAttributes, ReactNode } from 'react';

import { BaseIconButton } from '../icon-buttons/BaseIconButton';
import CloseIcon from '../../icons/Close';
import NotificationFullIcon from '../../icons/NotificationFull';
import { Text } from '../typography';

import styles from './AchievementCard.module.scss';

export type AchievementCardVariant = 'default' | 'disabled' | 'new';

export const ACHIEVEMENT_CARD_VARIANTS: AchievementCardVariant[] = ['default', 'disabled', 'new'];

export interface AchievementCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  variant?: AchievementCardVariant;
  title: ReactNode;
  imageSrc?: string;
  imageAlt?: string;
  description?: ReactNode;
  isOpen?: boolean;
  onClose?: () => void;
  closeAriaLabel?: string;
}

const variantClass: Record<AchievementCardVariant, string | undefined> = {
  default: undefined,
  disabled: styles.disabled,
  new: undefined,
};

export const AchievementCard = ({
  variant = 'default',
  title,
  imageSrc,
  imageAlt = '',
  description,
  isOpen = false,
  onClose,
  closeAriaLabel = 'Закрыть',
  className,
  ...rest
}: AchievementCardProps) => {
  const titleVariant = isOpen ? 'titleM' : 'titleS';

  return (
    <div
      className={clsx(styles.root, variantClass[variant], isOpen && styles.open, className)}
      {...rest}
    >
      <div className={styles.media}>
        {imageSrc != null && <img className={styles.image} src={imageSrc} alt={imageAlt} />}
        {variant === 'disabled' && <span className={styles.fog} aria-hidden />}
      </div>

      {variant === 'new' && !isOpen && (
        <span className={styles.badge} aria-hidden>
          <NotificationFullIcon style={{ width: 40, height: 40 }} />
        </span>
      )}

      <Text variant={titleVariant} as="h3" className={styles.title}>
        {title}
      </Text>

      {description != null && (
        <Text variant="textAttribute" as="p" className={styles.description}>
          {description}
        </Text>
      )}

      {isOpen && (
        <BaseIconButton
          className={styles.close}
          aria-label={closeAriaLabel}
          onClick={onClose}
          glyph={<CloseIcon />}
        />
      )}
    </div>
  );
};
