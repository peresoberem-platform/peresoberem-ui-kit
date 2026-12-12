import { describe, expect, it } from 'vitest';

import { formatDateTime } from './formatDateTime';

describe('formatDateTime', () => {
  it('formats a UTC instant in the local zone', () => {
    expect(formatDateTime('2026-04-11T12:00:00Z')).toBe('11 апреля 2026 в 15:00');
    expect(formatDateTime(new Date('2026-04-11T12:00:00Z'))).toBe('11 апреля 2026 в 15:00');
  });

  it('returns an empty string for an invalid instant', () => {
    expect(formatDateTime('not-a-date')).toBe('');
    expect(formatDateTime(new Date(Number.NaN))).toBe('');
  });
});
