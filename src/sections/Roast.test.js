jest.mock('../animations/useRoastReveals', () => ({ useRoastReveals: jest.fn() }));
import { render, screen } from '@testing-library/react';
import Roast from './Roast';

test('renders at least three deadpan roast notes', () => {
  render(<Roast />);
  const notes = screen.getAllByTestId('roast-note');
  expect(notes.length).toBeGreaterThanOrEqual(3);
});

test('calls the reveal hook on mount', () => {
  const { useRoastReveals } = require('../animations/useRoastReveals');
  render(<Roast />);
  expect(useRoastReveals).toHaveBeenCalled();
});
