import { BOOKING_URL } from './constants';
import { SINS } from './sins';
import { JARGON_BLOCK, BRAG_POINTS } from './jargon';

test('booking url is the live cal.com link', () => {
  expect(BOOKING_URL).toBe('https://cal.com/connor-enosi/funnel-strategy');
});

test('sins has at least 6 entries with required fields', () => {
  expect(SINS.length).toBeGreaterThanOrEqual(6);
  SINS.forEach((s) => {
    expect(typeof s.id).toBe('string');
    expect(s.title.length).toBeGreaterThan(0);
    expect(s.plaque.length).toBeGreaterThan(0);
  });
});

test('sin ids are unique', () => {
  const ids = SINS.map((s) => s.id);
  expect(new Set(ids).size).toBe(ids.length);
});

test('jargon block is a long credibility wall with no em-dashes', () => {
  expect(JARGON_BLOCK.length).toBeGreaterThan(300);
  expect(JARGON_BLOCK).toMatch(/generating|scaling|figures/i);
  expect(JARGON_BLOCK).not.toContain('—');
});

test('brag points has at least 4 numbered value items', () => {
  expect(BRAG_POINTS.length).toBeGreaterThanOrEqual(4);
  BRAG_POINTS.forEach((p) => expect(p.length).toBeGreaterThan(0));
});
