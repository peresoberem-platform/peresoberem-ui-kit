import { clsx } from 'clsx';
import { useState, type ButtonHTMLAttributes, type MouseEvent, type ReactNode } from 'react';

import { formatReceivedAt } from '../../format/receivedAt';
import NotificationFullIcon from '../../icons/NotificationFull';
import { IconBadge } from '../icon-buttons/IconBadge';
import { Dialog } from '../modals/Dialog';
import { Text } from '../typography';

import styles from './AchievementCard.module.scss';

export interface AchievementCardProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'title' | 'onClick'> {
  src?: string;
  title: ReactNode;
  description?: ReactNode;
  receivedAt?: Date | string;
  isNew?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onClick?: ButtonHTMLAttributes<HTMLButtonElement>['onClick'];
}

export const AchievementCard = ({
  src,
  title,
  description,
  receivedAt,
  isNew = false,
  open,
  onOpenChange,
  onClick,
  className,
  type = 'button',
  ...rest
}: AchievementCardProps) => {
  const dateLabel = receivedAt == null ? '' : formatReceivedAt(receivedAt);
  const received = dateLabel !== '';
  const controlled = open !== undefined;
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const isOpen = controlled ? open : uncontrolledOpen;

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (!controlled) setUncontrolledOpen(true);
    onOpenChange?.(true);
  };

  const handleClose = () => {
    if (!controlled) setUncontrolledOpen(false);
    onOpenChange?.(false);
  };

  return (
    <>
      <button
        type={type}
        className={clsx(styles.root, !received && styles.unreceived, className)}
        onClick={handleClick}
        {...rest}
      >
        <span className={styles.media}>
          {src != null && <img className={styles.image} src={src} alt="" />}
          {!received && <span className={styles.fog} aria-hidden />}
        </span>

        {isNew && (
          <IconBadge
            className={styles.badge}
            color="yellow"
            icon={<NotificationFullIcon />}
            aria-hidden
          />
        )}

        <Text variant="titleS" as="span" className={styles.title}>
          {title}
        </Text>

        {received ? (
          <Text variant="textAttribute" as="span" align="center" className={styles.date}>
            {dateLabel}
          </Text>
        ) : (
          description != null && (
            <Text variant="textAttribute" as="span" align="center" className={styles.description}>
              {description}
            </Text>
          )
        )}
      </button>

      <Dialog
        isOpen={isOpen}
        onClose={handleClose}
        showCloseIcon
        maxWidth="md"
      >
        <Dialog.Body>
          {src != null && <img className={styles.dialogImage} src={src} alt="" />}
          <Text variant="titleM" as="h2" className={styles.dialogTitle}>
            {title}
          </Text>
          {received && (
            <Text variant="textAttribute" as="p" align="center" className={styles.dialogDate}>
              {dateLabel}
            </Text>
          )}
          {description != null && (
            <Text variant="textAttribute" as="p" align="center" className={styles.dialogDescription}>
              {description}
            </Text>
          )}
        </Dialog.Body>
      </Dialog>
    </>
  );
};
