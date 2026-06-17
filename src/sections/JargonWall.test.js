jest.mock('../animations/usePrefersReducedMotion', () => ({ usePrefersReducedMotion: jest.fn(() => false) }));
import { render, screen } from '@testing-library/react';
import JargonWall from './JargonWall';
import { TRUST_LOGO_COUNT } from '../data/jargon';
import { usePrefersReducedMotion } from '../animations/usePrefersReducedMotion';

test('renders the jargon block twice for a seamless loop', () => {
  render(<JargonWall />);
  expect(screen.getAllByTestId('jargon-copy').length).toBe(2);
});

test('renders a fake trust logo row and the never-resolving caption', () => {
  const { container } = render(<JargonWall />);
  expect(container.querySelectorAll('.corp-logo').length).toBe(TRUST_LOGO_COUNT);
  expect(screen.getByText(/still loading what they actually do/i)).toBeInTheDocument();
});

test('pauses the loop under reduced motion', () => {
  usePrefersReducedMotion.mockReturnValue(true);
  const { container } = render(<JargonWall />);
  expect(container.querySelector('.corp-wall')).toHaveClass('is-paused');
});
