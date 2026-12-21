import { useState, type ButtonHTMLAttributes, type MouseEvent, type ReactNode } from 'react';
import { tv } from '../../styles/tv';

import { formatDateTime } from '../../utils/formatDateTime';
import NotificationFullIcon from '../../icons/NotificationFull';
import { IconBadge } from '../Data display/IconBadge';
import { Dialog } from '../Overlays/Dialog';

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
    root: 'relative flex flex-col items-center gap-2 box-border w-32 h-[260px] m-2 p-0 border-0 rounded-none bg-transparent font-[inherit] text-inherit cursor-pointer',
    media: 'relative shrink-0 size-32 overflow-hidden rounded-none bg-general-yellow-light',
    image: 'block w-full h-32 object-cover pointer-events-none rounded-none',
    fog: 'absolute inset-0 bg-general-black mix-blend-color pointer-events-none',
    badge: 'absolute top-1 right-1 pointer-events-none',
    title:
      'm-0 w-full shrink-0 font-sans text-15 font-medium text-general-black uppercase box-content overflow-hidden leading-5 line-clamp-2',
    date: 'm-0 w-full shrink-0 font-sans text-15 font-[200] text-general-grey text-center overflow-hidden leading-5 whitespace-nowrap text-ellipsis',
    description:
      'm-0 w-full shrink-0 font-sans text-15 font-[200] text-general-grey text-center overflow-hidden line-clamp-3 [text-box-trim:trim-both] [text-box-edge:cap_alphabetic]',
    dialogImage: 'block w-full aspect-square object-cover pointer-events-none rounded-base',
    dialogTitle: 'm-0 w-full font-sans text-18 font-medium text-general-black uppercase',
    dialogDate: 'm-0 w-full font-sans text-15 font-[200] text-general-grey text-center',
    dialogDescription: 'm-0 w-full font-sans text-15 font-[200] text-center text-general-black',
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

        <span className={styles.title()}>{title}</span>

        {received ? (
          <span className={styles.date()}>{dateLabel}</span>
        ) : (
          description != null && <span className={styles.description()}>{description}</span>
        )}
      </button>

      <Dialog isOpen={isOpen} onClose={handleClose} showCloseIcon maxWidth="md">
        <Dialog.Body>
          {src != null && <img className={styles.dialogImage()} src={src} alt="" />}
          <h2 className={styles.dialogTitle()}>{title}</h2>
          {received && <p className={styles.dialogDate()}>{dateLabel}</p>}
          {description != null && <p className={styles.dialogDescription()}>{description}</p>}
        </Dialog.Body>
      </Dialog>
    </>
  );
};
