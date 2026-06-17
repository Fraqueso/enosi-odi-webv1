import { BOOKING_URL } from './constants';
import { SINS } from './sins';
import { JARGON_BLOCK, TRUST_LOGO_COUNT } from './jargon';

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

test('jargon block is long buzzword soup with no em-dashes', () => {
  expect(JARGON_BLOCK.length).toBeGreaterThan(300);
  expect(JARGON_BLOCK).toMatch(/synergistic|omnichannel|flywheel/i);
  expect(JARGON_BLOCK).not.toContain('—');
  expect(TRUST_LOGO_COUNT).toBeGreaterThanOrEqual(5);
});
