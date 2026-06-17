import { render, screen } from '@testing-library/react';
import HallOfShame from './HallOfShame';
import { SINS } from '../data/sins';

test('renders one card per sin', () => {
  render(<HallOfShame />);
  expect(screen.getAllByTestId('sin-card').length).toBe(SINS.length);
});

test('renders sin titles and plaques', () => {
  render(<HallOfShame />);
  expect(screen.getByText(/the stock handshake/i)).toBeInTheDocument();
  expect(screen.getByText(/two men in suits/i)).toBeInTheDocument();
});
