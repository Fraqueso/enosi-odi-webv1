import { render, screen } from '@testing-library/react';
import YikesCta from './YikesCta';

test('renders one link to the booking url with both labels', () => {
  render(<YikesCta />);
  const link = screen.getByRole('link');
  expect(link).toHaveAttribute('href', 'https://cal.com/connor-enosi/funnel-strategy');
  expect(link).toHaveTextContent(/yikes\./i);
  expect(link).toHaveTextContent(/book a call/i);
});
