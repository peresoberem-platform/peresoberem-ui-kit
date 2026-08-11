import type { ReactNode } from 'react';
import { clsx } from 'clsx';

import { EventCardBody, withEventData, type EventCardProps } from './EventCard';

import styles from './ActivityCard.module.css';
import { TopButton } from '../buttons';

export type ActivityCardVariant = 'image' | 'placeholder';

export const ACTIVITY_CARD_VARIANTS: ActivityCardVariant[] = ['image', 'placeholder'];

export type ActivityCardProps = {
  /** `image` — с фото (Figma 1076:13697); `placeholder` — пустая область (Figma 1074:13584) */
  variant?: ActivityCardVariant;
  imageSrc?: string;
  imageAlt?: string;
  /** Свой блок вместо `imageSrc` / плейсхолдера */
  image?: ReactNode;
  actionLabel?: string;
  onAction?: () => void;
  actionDisabled?: boolean;
} & EventCardProps;

/**
 * Карточка мероприятия (Figma: Проба сайта — 1076:13697, 1074:13584).
 * Шире 700px — изображение справа; 700px и уже — без изображения.
 */
export const ActivityCard = (props: ActivityCardProps) => {
  const {
    variant = 'image',
    imageSrc,
    imageAlt = '',
    image,
    actionLabel = 'Регистрация',
    onAction,
    actionDisabled,
    title,
    time,
    dateParts,
    date,
    timezone,
    mode,
    modeLabel,
    sphere,
    subtitle,
    description,
    descriptionParts,
    className,
    ...rest
  } = withEventData(props);

  const showImage = variant === 'image' && (image != null || imageSrc != null);
  const showMedia = variant === 'placeholder' || showImage || image != null;

  return (
    <article className={clsx(styles.root, className)} {...rest}>
      <div className={styles.inner}>
        <div className={styles.main}>
          <div className={styles.content}>
            <h2 className={styles.title}>{title}</h2>
            <EventCardBody
              time={time}
              dateParts={dateParts}
              date={date}
              timezone={timezone}
              mode={mode}
              modeLabel={modeLabel}
              sphere={sphere}
              subtitle={subtitle}
              description={description}
              descriptionParts={descriptionParts}
            />
          </div>

          <div className={styles.footer}>
            <TopButton
              variant="emerald"
              className={styles.action}
              disabled={actionDisabled}
              onClick={onAction}
            >
              {actionLabel}
            </TopButton>
          </div>
        </div>

        {showMedia && (
          <div className={styles.media}>
            {image != null ? (
              image
            ) : showImage ? (
              <img className={styles.image} src={imageSrc} alt={imageAlt} />
            ) : (
              <div className={styles.mediaPlaceholder} aria-hidden />
            )}
          </div>
        )}
      </div>
    </article>
  );
};
