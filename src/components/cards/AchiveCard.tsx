import { clsx } from 'clsx';
import type { HTMLAttributes, ReactNode } from 'react';

import { BaseIconButton } from '../icon-buttons/BaseIconButton';
import { Icon } from '../../icons';
import { Text } from '../typography';

import styles from './AchiveCard.module.scss';

export type AchiveCardVariant = 'default' | 'disabled' | 'new';

export const ACHIVE_CARD_VARIANTS: AchiveCardVariant[] = ['default', 'disabled', 'new'];

export interface AchiveCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  variant?: AchiveCardVariant;
  title: ReactNode;
  imageSrc?: string;
  imageAlt?: string;
  description?: ReactNode;
  isOpen?: boolean;
  onClose?: () => void;
  closeAriaLabel?: string;
}

const variantClass: Record<AchiveCardVariant, string | undefined> = {
  default: undefined,
  disabled: styles.disabled,
  new: undefined,
};

export const AchiveCard = ({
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
}: AchiveCardProps) => {
  const Title = isOpen ? Text.Contents.Title.M : Text.Contents.Title.S;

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
          <Icon.Notification size={40} variant="full" />
        </span>
      )}

      <Title as="h3" className={styles.title}>
        {title}
      </Title>

      {description != null && (
        <Text.Contents.Text.Attribute as="p" className={styles.description}>
          {description}
        </Text.Contents.Text.Attribute>
      )}

      {isOpen && (
        <BaseIconButton
          className={styles.close}
          aria-label={closeAriaLabel}
          onClick={onClose}
          glyph={<Icon.Close size={20} variant="line" />}
        />
      )}
    </div>
  );
};
