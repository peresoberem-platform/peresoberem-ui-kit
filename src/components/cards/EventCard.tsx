import { useState } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';

import { IconChevronUp30x20PxColor, IconChevronDown30x20PxColor } from '../../icons';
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
  /** Заголовок карточки (uppercase в стиле) */
  title: ReactNode;
  /** Время, напр. «19.00» */
  time?: ReactNode;
  /** Части даты с gap 5px: день, месяц, год */
  dateParts?: ReactNode[];
  /** Полностью свой блок даты вместо time + dateParts */
  date?: ReactNode;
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
  className?: string;
} & Omit<HTMLAttributes<HTMLElement>, 'title'>;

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
}: Pick<EventCardProps, 'time' | 'dateParts' | 'date'>) {
  if (date != null) {
    return <div className={styles.date}>{date}</div>;
  }

  if (time == null && (dateParts == null || dateParts.length === 0)) {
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
    </div>
  );
}

export type EventCardBodyProps = Pick<
  EventCardProps,
  | 'time'
  | 'dateParts'
  | 'date'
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
  mode,
  modeLabel,
  sphere,
  subtitle,
  description,
  descriptionParts,
  expanded = true,
}: EventCardBodyProps) => {
  const resolvedModeLabel = mode != null ? (modeLabel ?? MODE_LABEL[mode]) : null;
  const resolvedDescription =
    description ?? (descriptionParts != null ? renderEventCardDescription(descriptionParts) : null);

  const hasMeta =
    date != null ||
    time != null ||
    (dateParts != null && dateParts.length > 0) ||
    resolvedModeLabel != null ||
    sphere != null;

  return (
    <div className={styles.body}>
      {hasMeta && (
        <div className={styles.meta}>
          <EventCardDate time={time} dateParts={dateParts} date={date} />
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
export const EventCard = ({
  title,
  time,
  dateParts,
  date,
  mode,
  modeLabel,
  sphere,
  subtitle,
  description,
  descriptionParts,
  expandable,
  defaultExpanded = false,
  className,
  ...rest
}: EventCardProps) => {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const isExpanded = !expandable || expanded;

  return (
    <article className={[styles.root, className].filter(Boolean).join(' ')} {...rest}>
      <div className={styles.content}>
        <h2 className={styles.title}>{title}</h2>
        <EventCardBody
          time={time}
          dateParts={dateParts}
          date={date}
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
            className={styles.toggleBtn}
            onClick={() => setExpanded((e) => !e)}
            aria-label={expanded ? 'Свернуть' : 'Развернуть'}
            aria-expanded={expanded}
          >
            {expanded ? <IconChevronUp30x20PxColor width={30} height={21} /> : <IconChevronDown30x20PxColor width={30} height={21} />}
          </button>
        )}
      </div>
    </article>
  );
};
