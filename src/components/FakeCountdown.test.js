import { render, screen, act } from '@testing-library/react';
import FakeCountdown from './FakeCountdown';

test('renders and counts down each second', () => {
  jest.useFakeTimers();
  render(<FakeCountdown start={299} />);
  expect(screen.getByRole('timer')).toHaveTextContent('00:04:59');
  act(() => { jest.advanceTimersByTime(1000); });
  expect(screen.getByRole('timer')).toHaveTextContent('00:04:58');
  jest.useRealTimers();
});
