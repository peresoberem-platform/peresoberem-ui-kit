import type { EventCardMode, EventCardProps } from './EventCard';

/** Формат события из API; неизвестные значения показываются как есть. */
export type EventApiFormat = 'online' | 'offline' | (string & {});

export type EventApiSphere = {
  id: number;
  title: string;
};

/** Событие в том виде, в каком его отдаёт API (элемент `results[]`). */
export type EventApiItem = {
  id: number;
  title: string;
  /** ISO 8601 со смещением, напр. «2026-07-30T13:55:59+03:00» */
  datetime: string;
  /** Подпись таймзоны, напр. «UTC+3» */
  timezone?: string | null;
  format?: EventApiFormat | null;
  sphere?: EventApiSphere | null;
  announcementDescription?: string | null;
  reportShortDescription?: string | null;
  reportAdditionalDescription?: string | null;
};

/** Пагинированный ответ со списком событий. */
export type EventApiList = {
  count: number;
  totalPages: number;
  page: number;
  pageSize: number;
  results: EventApiItem[];
};

/**
 * Что за событие показывает карточка: предстоящее (анонс) или прошедшее (отчёт).
 * Определяет и тексты, и внешний вид — см. EventCard.
 */
export type EventCardKind = 'announcement' | 'report';

export const EVENT_CARD_KINDS: EventCardKind[] = ['announcement', 'report'];

const MONTHS_GENITIVE = [
  'января',
  'февраля',
  'марта',
  'апреля',
  'мая',
  'июня',
  'июля',
  'августа',
  'сентября',
  'октября',
  'ноября',
  'декабря',
];

const LITERAL_DATETIME = /^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})/;
const UTC_OFFSET = /^UTC\s*([+-])\s*(\d{1,2})(?::?(\d{2}))?$/i;

const pad2 = (value: number) => String(value).padStart(2, '0');

const text = (value?: string | null) => {
  const trimmed = value?.trim();
  return trimmed != null && trimmed !== '' ? trimmed : undefined;
};

/** «UTC+3» → 180 минут. Возвращает null, если подпись не распознана. */
export function parseUtcOffsetMinutes(timezone?: string | null): number | null {
  const match = timezone != null ? UTC_OFFSET.exec(timezone.trim()) : null;
  if (match == null) {
    return null;
  }

  const sign = match[1] === '-' ? -1 : 1;
  return sign * (Number(match[2]) * 60 + Number(match[3] ?? 0));
}

type WallClock = { year: number; month: number; day: number; hours: number; minutes: number };

/**
 * Настенное время события. Если известна таймзона (`UTC±H`), момент пересчитывается
 * в неё; иначе берутся компоненты прямо из строки (т.е. смещение, записанное в ISO).
 */
function toWallClock(datetime: string, offsetMinutes: number | null): WallClock | null {
  const ms = Date.parse(datetime);

  if (offsetMinutes != null && !Number.isNaN(ms)) {
    const shifted = new Date(ms + offsetMinutes * 60_000);
    return {
      year: shifted.getUTCFullYear(),
      month: shifted.getUTCMonth() + 1,
      day: shifted.getUTCDate(),
      hours: shifted.getUTCHours(),
      minutes: shifted.getUTCMinutes(),
    };
  }

  const literal = LITERAL_DATETIME.exec(datetime);
  if (literal != null) {
    return {
      year: Number(literal[1]),
      month: Number(literal[2]),
      day: Number(literal[3]),
      hours: Number(literal[4]),
      minutes: Number(literal[5]),
    };
  }

  if (!Number.isNaN(ms)) {
    const local = new Date(ms);
    return {
      year: local.getFullYear(),
      month: local.getMonth() + 1,
      day: local.getDate(),
      hours: local.getHours(),
      minutes: local.getMinutes(),
    };
  }

  return null;
}

export type EventDateTimeParts = {
  /** Время в формате карточки, напр. «13.55» */
  time: string;
  /** День, месяц, год — под `dateParts` карточки */
  dateParts: [string, string, string];
};

/** Разбирает `datetime` из API в `time` + `dateParts` карточки. */
export function formatEventDateTime(
  datetime: string,
  timezone?: string | null,
): EventDateTimeParts | null {
  const clock = toWallClock(datetime, parseUtcOffsetMinutes(timezone));
  if (clock == null) {
    return null;
  }

  return {
    time: `${pad2(clock.hours)}.${pad2(clock.minutes)}`,
    dateParts: [
      String(clock.day),
      MONTHS_GENITIVE[clock.month - 1] ?? pad2(clock.month),
      String(clock.year),
    ],
  };
}

const MODE_BY_FORMAT: Record<string, EventCardMode> = {
  online: 'online',
  offline: 'offline',
};

const CONTENT_BY_KIND: Record<
  EventCardKind,
  (event: EventApiItem) => { subtitle?: string; description?: string }
> = {
  announcement: (event) => ({
    description: text(event.announcementDescription),
  }),
  report: (event) => ({
    subtitle: text(event.reportShortDescription),
    description: text(event.reportAdditionalDescription) ?? text(event.announcementDescription),
  }),
};

export type MapEventToCardPropsOptions = {
  /** `announcement` (по умолчанию) — анонс; `report` — краткое описание + доп. описание отчёта */
  kind?: EventCardKind;
  /** Показывать подпись таймзоны рядом с датой (по умолчанию true) */
  showTimezone?: boolean;
};

export type MappedEventCardProps = Pick<
  EventCardProps,
  'title' | 'time' | 'dateParts' | 'timezone' | 'mode' | 'modeLabel' | 'sphere' | 'subtitle' | 'description'
>;

/**
 * Приводит событие из API к пропсам карточки.
 * `<EventCard {...mapEventToCardProps(item)} />` либо просто `<EventCard event={item} />`.
 */
export function mapEventToCardProps(
  event: EventApiItem,
  { kind = 'announcement', showTimezone = true }: MapEventToCardPropsOptions = {},
): MappedEventCardProps {
  const datetime = formatEventDateTime(event.datetime, event.timezone);
  const format = text(event.format);
  const mode = format != null ? MODE_BY_FORMAT[format.toLowerCase()] : undefined;

  return {
    title: event.title,
    time: datetime?.time,
    dateParts: datetime?.dateParts,
    timezone: showTimezone ? text(event.timezone) : undefined,
    mode,
    // неизвестный формат («hybrid» и т.п.) показываем как есть
    modeLabel: mode == null ? format : undefined,
    sphere: text(event.sphere?.title),
    ...CONTENT_BY_KIND[kind](event),
  };
}
