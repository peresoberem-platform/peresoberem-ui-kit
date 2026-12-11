import { describe, expect, it } from 'vitest';

import { formatReceivedAt } from './receivedAt';

describe('formatReceivedAt', () => {
  it('formats a UTC instant in the local zone', () => {
    expect(formatReceivedAt('2026-04-11T12:00:00Z')).toBe('11 апреля 2026 в 15:00');
    expect(formatReceivedAt(new Date('2026-04-11T12:00:00Z'))).toBe('11 апреля 2026 в 15:00');
  });

  it('returns an empty string for an invalid instant', () => {
    expect(formatReceivedAt('not-a-date')).toBe('');
    expect(formatReceivedAt(new Date(Number.NaN))).toBe('');
  });
});
