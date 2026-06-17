import { render, screen } from '@testing-library/react';
import UglyHero from './UglyHero';

test('renders the thesis headline', () => {
  render(<UglyHero />);
  expect(screen.getByRole('heading', { name: /does your funnel look like this\?/i })).toBeInTheDocument();
});

test('renders funnel junk: call CTA, countdown, logo bar', () => {
  render(<UglyHero />);
  expect(screen.getAllByText(/book your call/i).length).toBeGreaterThan(0);
  expect(screen.getByRole('timer')).toBeInTheDocument();
  expect(screen.getByText(/as seen on/i)).toBeInTheDocument();
});

test('hero section carries the back-to-top anchor id', () => {
  const { container } = render(<UglyHero />);
  expect(container.querySelector('section#top')).toBeInTheDocument();
});
