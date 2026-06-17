import { render, screen, fireEvent } from '@testing-library/react';
import BookCallButton from './BookCallButton';

test('links to the live cal.com booking url in a new tab', () => {
  render(<BookCallButton>Book a call</BookCallButton>);
  const link = screen.getByRole('link', { name: /book a call/i });
  expect(link).toHaveAttribute('href', 'https://cal.com/connor-enosi/funnel-strategy');
  expect(link).toHaveAttribute('target', '_blank');
  expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'));
});

test('shows a loading state when clicked', () => {
  render(<BookCallButton>Book a call</BookCallButton>);
  const link = screen.getByRole('link', { name: /book a call/i });
  expect(link).toHaveAttribute('aria-busy', 'false');
  fireEvent.click(link);
  expect(link).toHaveAttribute('aria-busy', 'true');
});

test('passes through a custom className', () => {
  render(<BookCallButton className="payoff-cta">Book a call</BookCallButton>);
  expect(screen.getByRole('link')).toHaveClass('payoff-cta');
});
