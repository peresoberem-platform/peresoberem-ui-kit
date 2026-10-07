import { useState } from 'react';
import { clsx } from 'clsx';
import type { HTMLAttributes, ReactNode } from 'react';

import { Icon } from '../../icons';
import { TopButton } from '../buttons';
import { mapEventToCardProps, type EventApiItem, type EventCardKind } from './eventData';
import styles from './EventCard.module.scss';

export type EventCardMode = 'online' | 'offline';

export const EVENT_CARD_MODES: EventCardMode[] = ['online', 'offline'];

const MODE_LABEL: Record<EventCardMode, string> = {
  online: 'Онлайн',
  offline: 'Оффлайн',
};

/** Чем закрыть медиа-область анонса, если иллюстрации нет. */
export type EventCardMedia = 'image' | 'placeholder';

export type EventCardDescriptionPart =
  | { type: 'text'; value: string }
  | { type: 'link'; value: string; href: string; target?: string; rel?: string };

export type EventCardProps = {
  /**
   * Что за событие. `announcement` — предстоящее: широкая жёлтая карточка
   * с иллюстрацией и кнопкой записи. `report` — прошедшее: узкая белая плитка
   * с итогами и раскрытием. Выбирает и тексты из `event`, и внешний вид.
   */
  kind: EventCardKind;
  /** Заголовок карточки (uppercase в стиле); обязателен, если не передан `event` */
  title?: ReactNode;
  /** Время, напр. «19.00» */
  time?: ReactNode;
  /** Части даты с gap 5px: день, месяц, год */
  dateParts?: ReactNode[];
  /** Полностью свой блок даты вместо time + dateParts */
  date?: ReactNode;
  /** Подпись таймзоны рядом с датой, напр. «UTC+3» */
  timezone?: ReactNode;
  mode?: EventCardMode;
  /** Подпись тега режима; по умолчанию Онлайн / Оффлайн */
  modeLabel?: string;
  /** Тег сферы (Subjects, After, …) */
  sphere?: ReactNode;
  subtitle?: ReactNode;
  /** Описание; можно передать ReactNode со ссылками или `descriptionParts` */
  description?: ReactNode;
  descriptionParts?: EventCardDescriptionPart[];

  /** Только `announcement`: `image` — с иллюстрацией, `placeholder` — пустая область */
  media?: EventCardMedia;
  imageSrc?: string;
  imageAlt?: string;
  /** Свой блок вместо `imageSrc` / плейсхолдера */
  image?: ReactNode;
  actionLabel?: string;
  onAction?: () => void;
  actionDisabled?: boolean;

  /** Только `report`: кнопка раскрытия; в свёрнутом виде прячет subtitle и description */
  expandable?: boolean;
  /** Начальное состояние при expandable=true (по умолчанию false — свёрнуто) */
  defaultExpanded?: boolean;

  /** Событие из API — заполняет пропсы карточки; явно переданные пропсы приоритетнее */
  event?: EventApiItem;
  className?: string;
} & Omit<HTMLAttributes<HTMLElement>, 'title'>;

const dropUndefined = <T extends object>(props: T): Partial<T> =>
  Object.fromEntries(Object.entries(props).filter(([, value]) => value !== undefined)) as Partial<T>;

/**
 * Подставляет данные из `event` там, где явные пропсы не заданы,
 * и убирает `event` из пропсов, уходящих в DOM.
 */
export function withEventData<P extends EventCardProps>(props: P): Omit<P, 'event'> {
  const { event, ...rest } = props;

  if (event == null) {
    return rest;
  }

  return {
    ...(mapEventToCardProps(event, { kind: props.kind }) as Partial<P>),
    ...dropUndefined(rest),
  } as Omit<P, 'event'>;
}

/** Класс для ссылок внутри `description` (если собираете вручную). */
export const eventCardDescriptionLink = styles.descriptionLink;

export function renderEventCardDescription(parts: EventCardDescriptionPart[]): ReactNode {
  return parts.map((part, index) =>
    part.type === 'link' ? (
      <a
        key={`link-${index}`}
        href={part.href}
        className={styles.descriptionLink}
        target={part.target ?? '_blank'}
        rel={part.rel ?? 'noopener noreferrer'}
      >
        {part.value}
      </a>
    ) : (
      <span key={`text-${index}`}>{part.value}</span>
    ),
  );
}

function EventCardDate({
  time,
  dateParts,
  date,
  timezone,
}: Pick<EventCardProps, 'time' | 'dateParts' | 'date' | 'timezone'>) {
  if (date != null) {
    return <div className={styles.date}>{date}</div>;
  }

  if (time == null && (dateParts == null || dateParts.length === 0) && timezone == null) {
    return null;
  }

  return (
    <div className={styles.date}>
      {time != null && <span>{time}</span>}
      {dateParts != null && dateParts.length > 0 && (
        <span className={styles.datePartGroup}>
          {dateParts.map((part, index) => (
            <span key={index}>{part}</span>
          ))}
        </span>
      )}
      {timezone != null && <span className={styles.timezone}>{timezone}</span>}
    </div>
  );
}

export type EventCardBodyProps = Pick<
  EventCardProps,
  | 'time'
  | 'dateParts'
  | 'date'
  | 'timezone'
  | 'mode'
  | 'modeLabel'
  | 'sphere'
  | 'subtitle'
  | 'description'
  | 'descriptionParts'
> & {
  /** Показывать subtitle и description (для режима expandable) */
  expanded?: boolean;
};

/** Мета, подзаголовок и описание карточки события. */
export const EventCardBody = ({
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
  expanded = true,
}: EventCardBodyProps) => {
  const resolvedModeLabel = modeLabel ?? (mode != null ? MODE_LABEL[mode] : null);
  const resolvedDescription =
    description ?? (descriptionParts != null ? renderEventCardDescription(descriptionParts) : null);

  const hasMeta =
    date != null ||
    time != null ||
    (dateParts != null && dateParts.length > 0) ||
    timezone != null ||
    resolvedModeLabel != null ||
    sphere != null;

  return (
    <div className={styles.body}>
      {hasMeta && (
        <div className={styles.meta}>
          <EventCardDate time={time} dateParts={dateParts} date={date} timezone={timezone} />
          {(resolvedModeLabel != null || sphere != null) && (
            <div className={styles.tags}>
              {resolvedModeLabel != null && (
                <span className={[styles.tag, styles.tagMode].join(' ')}>{resolvedModeLabel}</span>
              )}
              {sphere != null && <span className={[styles.tag, styles.tagSphere].join(' ')}>{sphere}</span>}
            </div>
          )}
        </div>
      )}

      {expanded && subtitle != null && <p className={styles.subtitle}>{subtitle}</p>}
      {expanded && resolvedDescription != null && <p className={styles.description}>{resolvedDescription}</p>}
    </div>
  );
};

/**
 * Карточка события — одна на оба состояния.
 *
 * `kind="announcement"` — предстоящее (Figma: Проба сайта 1076:13697, 1074:13584):
 * широкая жёлтая карточка, шире 700px показывает иллюстрацию справа, снизу кнопка записи.
 *
 * `kind="report"` — прошедшее (Figma: Event 3448:108669): плитка 340px с итогами,
 * по кнопке раскрываются подзаголовок и описание.
 */
export const EventCard = (props: EventCardProps) => {
  const {
    kind,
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
    media = 'image',
    imageSrc,
    imageAlt = '',
    image,
    actionLabel = 'Регистрация',
    onAction,
    actionDisabled,
    expandable = true,
    defaultExpanded = false,
    className,
    ...rest
  } = withEventData(props);

  const [expanded, setExpanded] = useState(defaultExpanded);

  const body = (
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
      expanded={kind === 'announcement' || !expandable || expanded}
    />
  );

  if (kind === 'announcement') {
    const showImage = media === 'image' && (image != null || imageSrc != null);
    const showMedia = media === 'placeholder' || showImage || image != null;

    return (
      <article className={clsx(styles.announcement, className)} {...rest}>
        <div className={styles.announcementInner}>
          <div className={styles.announcementMain}>
            <div className={styles.announcementContent}>
              <h2 className={styles.title}>{title}</h2>
              {body}
            </div>

            <div className={styles.announcementFooter}>
              <TopButton
                variant="emerald"
                className={styles.announcementAction}
                disabled={actionDisabled}
                onClick={onAction}
              >
                {actionLabel}
              </TopButton>
            </div>
          </div>

          {showMedia && (
            <div className={styles.announcementMedia}>
              {image != null ? (
                image
              ) : showImage ? (
                <img className={styles.announcementImage} src={imageSrc} alt={imageAlt} />
              ) : (
                <div className={styles.announcementPlaceholder} aria-hidden />
              )}
            </div>
          )}
        </div>
      </article>
    );
  }

  return (
    <article className={clsx(styles.root, className)} {...rest}>
      <div className={styles.content}>
        <h2 className={styles.title}>{title}</h2>
        {body}
        {expandable && (
          <button
            type="button"
            className={clsx(styles.toggleBtn, expanded && styles.toggleBtnExpanded)}
            onClick={() => setExpanded((e) => !e)}
            aria-label={expanded ? 'Свернуть' : 'Развернуть'}
            aria-expanded={expanded}
          >
            <Icon.ChevronDown />
          </button>
        )}
      </div>
    </article>
  );
};
