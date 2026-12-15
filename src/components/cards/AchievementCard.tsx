import { useState, type ButtonHTMLAttributes, type MouseEvent, type ReactNode } from 'react';
import { tv } from 'tailwind-variants';

import { formatDateTime } from '../../utils/formatDateTime';
import NotificationFullIcon from '../../icons/NotificationFull';
import { IconBadge } from '../icon-buttons/IconBadge';
import { Dialog } from '../modals/Dialog';
import { Text } from '../typography';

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

const card = tv({
  slots: {
    root: 'relative flex flex-col items-center gap-[10px] box-border w-40 h-[260px] m-[10px] p-0 border-0 rounded-none bg-transparent font-[inherit] text-inherit cursor-pointer',
    media: 'relative shrink-0 size-40 overflow-hidden rounded-none bg-general-yellow-light',
    image: 'block w-full h-40 object-cover pointer-events-none rounded-none',
    fog: 'absolute inset-0 bg-general-black mix-blend-color pointer-events-none',
    badge: 'absolute top-[5px] right-1 pointer-events-none',
    title: 'w-full shrink-0 uppercase box-content overflow-hidden leading-5 line-clamp-2',
    date: 'w-full shrink-0 text-center overflow-hidden leading-5 whitespace-nowrap text-ellipsis',
    description:
      'w-full shrink-0 text-center overflow-hidden line-clamp-3 [text-box-trim:trim-both] [text-box-edge:cap_alphabetic]',
    dialogImage: 'block w-full aspect-square object-cover pointer-events-none rounded-base',
    dialogTitle: 'w-full uppercase',
    dialogDate: 'w-full text-center',
    dialogDescription: 'w-full text-center text-general-black',
  },
  variants: {
    received: {
      true: {},
      false: { image: 'opacity-50' },
    },
  },
});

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
  const dateLabel = receivedAt == null ? '' : formatDateTime(receivedAt);
  const received = dateLabel !== '';
  const styles = card({ received });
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
      <button type={type} className={styles.root({ className })} onClick={handleClick} {...rest}>
        <span className={styles.media()}>
          {src != null && <img className={styles.image()} src={src} alt="" />}
          {!received && <span className={styles.fog()} aria-hidden />}
        </span>

        {isNew && (
          <IconBadge className={styles.badge()} color="yellow" icon={<NotificationFullIcon />} aria-hidden />
        )}

        <Text variant="titleS" as="span" className={styles.title()}>
          {title}
        </Text>

        {received ? (
          <Text variant="textAttribute" as="span" align="center" className={styles.date()}>
            {dateLabel}
          </Text>
        ) : (
          description != null && (
            <Text variant="textAttribute" as="span" align="center" className={styles.description()}>
              {description}
            </Text>
          )
        )}
      </button>

      <Dialog isOpen={isOpen} onClose={handleClose} showCloseIcon maxWidth="md">
        <Dialog.Body>
          {src != null && <img className={styles.dialogImage()} src={src} alt="" />}
          <Text variant="titleM" as="h2" className={styles.dialogTitle()}>
            {title}
          </Text>
          {received && (
            <Text variant="textAttribute" as="p" align="center" className={styles.dialogDate()}>
              {dateLabel}
            </Text>
          )}
          {description != null && (
            <Text variant="textAttribute" as="p" align="center" className={styles.dialogDescription()}>
              {description}
            </Text>
          )}
        </Dialog.Body>
      </Dialog>
    </>
  );
};
