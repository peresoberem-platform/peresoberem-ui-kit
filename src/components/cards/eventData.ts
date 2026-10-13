import type { EventCardMode, EventCardProps } from './EventCard';

export type EventApiFormat = 'online' | 'offline' | (string & {});

export type EventApiSphere = {
  id: number;
  title: string;
};

export type EventApiItem = {
  id: number;
  title: string;

  datetime: string;

  timezone?: string | null;
  format?: EventApiFormat | null;
  sphere?: EventApiSphere | null;
  announcementDescription?: string | null;
  reportShortDescription?: string | null;
  reportAdditionalDescription?: string | null;
};

export type EventApiList = {
  count: number;
  totalPages: number;
  page: number;
  pageSize: number;
  results: EventApiItem[];
};

export type EventCardType = 'announcement' | 'past';

export const EVENT_CARD_TYPES: EventCardType[] = ['announcement', 'past'];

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

export function parseUtcOffsetMinutes(timezone?: string | null): number | null {
  const match = timezone != null ? UTC_OFFSET.exec(timezone.trim()) : null;
  if (match == null) {
    return null;
  }

  const sign = match[1] === '-' ? -1 : 1;
  return sign * (Number(match[2]) * 60 + Number(match[3] ?? 0));
}

type WallClock = { year: number; month: number; day: number; hours: number; minutes: number };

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
  time: string;

  dateParts: [string, string, string];
};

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

const CONTENT_BY_TYPE: Record<
  EventCardType,
  (event: EventApiItem) => { subtitle?: string; description?: string }
> = {
  announcement: (event) => ({
    description: text(event.announcementDescription),
  }),
  past: (event) => ({
    subtitle: text(event.reportShortDescription),
    description: text(event.reportAdditionalDescription) ?? text(event.announcementDescription),
  }),
};

export type MapEventToCardPropsOptions = {
  type?: EventCardType;

  showTimezone?: boolean;
};

export type MappedEventCardProps = Pick<
  EventCardProps,
  'title' | 'time' | 'dateParts' | 'timezone' | 'mode' | 'modeLabel' | 'sphere' | 'subtitle' | 'description'
>;

export function mapEventToCardProps(
  event: EventApiItem,
  { type = 'announcement', showTimezone = true }: MapEventToCardPropsOptions = {},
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

    modeLabel: mode == null ? format : undefined,
    sphere: text(event.sphere?.title),
    ...CONTENT_BY_TYPE[type](event),
  };
}
