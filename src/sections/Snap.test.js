jest.mock('../animations/useSnapTimeline', () => ({ useSnapTimeline: jest.fn() }));
import { render, screen } from '@testing-library/react';
import Snap from './Snap';

test('renders the clean payoff line', () => {
  render(<Snap />);
  expect(screen.getByRole('heading', { name: /mine don't\./i })).toBeInTheDocument();
});

test('renders both the ugly and clean layers', () => {
  const { container } = render(<Snap />);
  expect(container.querySelector('.snap-ugly')).toBeInTheDocument();
  expect(container.querySelector('.snap-clean')).toBeInTheDocument();
});
