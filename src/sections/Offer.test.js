import { render, screen } from '@testing-library/react';
import Offer from './Offer';

test('renders the offer headline', () => {
  render(<Offer />);
  expect(screen.getByRole('heading', { name: /i'll fix your ugly funnel\./i })).toBeInTheDocument();
});

test('renders three plain bullets and a booking CTA', () => {
  render(<Offer />);
  expect(screen.getAllByTestId('offer-bullet').length).toBe(3);
  const link = screen.getByRole('link', { name: /book a call/i });
  expect(link).toHaveAttribute('href', 'https://cal.com/connor-enosi/funnel-strategy');
});

test('offer section carries the #offer anchor', () => {
  const { container } = render(<Offer />);
  expect(container.querySelector('section#offer')).toBeInTheDocument();
});
