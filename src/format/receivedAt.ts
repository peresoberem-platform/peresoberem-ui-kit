const dateTime = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

function part(parts: Intl.DateTimeFormatPart[], type: Intl.DateTimeFormatPartTypes) {
  return parts.find((item) => item.type === type)?.value ?? '';
}

export function formatReceivedAt(value: Date | string): string {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return '';

  const parts = dateTime.formatToParts(date);
  const hour = part(parts, 'hour');
  const minute = part(parts, 'minute');

  return `${part(parts, 'day')} ${part(parts, 'month')} ${part(parts, 'year')} в ${hour}:${minute}`;
}
