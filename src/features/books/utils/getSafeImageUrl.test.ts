import { describe, expect, it } from 'vitest';
import { getSafeImageUrl } from './getSafeImageUrl';

const { origin } = window.location;

describe('getSafeImageUrl', () => {
  it.each([
    ['an HTTPS URL', 'https://example.com/cover.jpg', 'https://example.com/cover.jpg'],
    ['a same-origin path', '/covers/emma.svg', `${origin}/covers/emma.svg`],
    ['a same-origin absolute URL', `${origin}/emma.svg`, `${origin}/emma.svg`],
    [
      'a URL with surrounding spaces',
      '  https://example.com/a.jpg ',
      'https://example.com/a.jpg',
    ],
  ])('allows %s', (_label, input, expected) => {
    expect(getSafeImageUrl(input)).toBe(expected);
  });

  it.each([
    ['undefined', undefined],
    ['an empty string', ''],
    ['only spaces', '   '],
    ['a malformed URL', 'https://'],
    ['a javascript: URL', 'javascript:alert(1)'],
    ['a javascript: URL in mixed case', ' JaVaScRiPt:alert(1)'],
    ['a data: URL', 'data:image/svg+xml,<svg onload="alert(1)"/>'],
    ['a blob: URL from another site', 'blob:https://example.com/123'],
    ['a plain HTTP URL from another site', 'http://example.com/cover.jpg'],
    ['a protocol-relative URL that resolves to HTTP', '//example.com/cover.jpg'],
  ])('rejects %s', (_label, input) => {
    expect(getSafeImageUrl(input)).toBeUndefined();
  });
});
