jest.mock('../animations/usePrefersReducedMotion', () => ({ usePrefersReducedMotion: jest.fn(() => false) }));
import { render, screen } from '@testing-library/react';
import JargonWall from './JargonWall';
import { BRAG_POINTS } from '../data/jargon';
import { usePrefersReducedMotion } from '../animations/usePrefersReducedMotion';

test('renders the jargon block twice for a seamless loop', () => {
  render(<JargonWall />);
  expect(screen.getAllByTestId('jargon-copy').length).toBe(2);
});

test('renders the numbered value points and the never-resolving caption', () => {
  render(<JargonWall />);
  expect(screen.getAllByRole('listitem').length).toBe(BRAG_POINTS.length);
  expect(screen.getByText(/still loading what they actually do/i)).toBeInTheDocument();
});

test('pauses the loop under reduced motion', () => {
  usePrefersReducedMotion.mockReturnValue(true);
  const { container } = render(<JargonWall />);
  expect(container.querySelector('.corp-wall')).toHaveClass('is-paused');
});
