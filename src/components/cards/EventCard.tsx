import { useState } from 'react';
import { clsx } from 'clsx';
import type { HTMLAttributes, ReactNode } from 'react';

import { Icon } from '../../icons';
import { mapEventToCardProps, type EventApiItem, type EventCardContent } from './eventData';
import styles from './EventCard.module.css';

export type EventCardMode = 'online' | 'offline';

export const EVENT_CARD_MODES: EventCardMode[] = ['online', 'offline'];

const MODE_LABEL: Record<EventCardMode, string> = {
  online: 'Онлайн',
  offline: 'Оффлайн',
};

export type EventCardDescriptionPart =
  | { type: 'text'; value: string }
  | { type: 'link'; value: string; href: string; target?: string; rel?: string };

export type EventCardProps = {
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
  /** Включает кнопку раскрытия/сворачивания; в свёрнутом состоянии скрывает subtitle и description */
  expandable?: boolean;
  /** Начальное состояние при expandable=true (по умолчанию false — свёрнуто) */
  defaultExpanded?: boolean;
  /** Событие из API — заполняет пропсы карточки; явно переданные пропсы приоритетнее */
  event?: EventApiItem;
  /** Какие тексты события брать: анонс (по умолчанию) или отчёт */
  eventContent?: EventCardContent;
  className?: string;
} & Omit<HTMLAttributes<HTMLElement>, 'title'>;

const dropUndefined = <T extends object>(props: T): Partial<T> =>
  Object.fromEntries(Object.entries(props).filter(([, value]) => value !== undefined)) as Partial<T>;

/**
 * Подставляет данные из `event` там, где явные пропсы не заданы,
 * и убирает `event` / `eventContent` из пропсов, уходящих в DOM.
 */
export function withEventData<P extends EventCardProps>(props: P): Omit<P, 'event' | 'eventContent'> {
  const { event, eventContent, ...rest } = props;

  if (event == null) {
    return rest;
  }

  return {
    ...(mapEventToCardProps(event, { content: eventContent }) as Partial<P>),
    ...dropUndefined(rest),
  } as Omit<P, 'event' | 'eventContent'>;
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
 * Карточка события (Figma: Event, 3448:108669).
 * Без кнопки «Результаты»; теги режима и сферы; описание со ссылками.
 * При expandable=true показывает кнопку раскрытия/сворачивания.
 */
export const EventCard = (props: EventCardProps) => {
  const {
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
    expandable = true,
    defaultExpanded = false,
    className,
    ...rest
  } = withEventData(props);

  const [expanded, setExpanded] = useState(defaultExpanded);
  const isExpanded = !expandable || expanded;

  return (
    <article className={clsx(styles.root, className)} {...rest}>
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
          expanded={isExpanded}
        />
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
