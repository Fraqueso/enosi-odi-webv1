import { render, screen } from '@testing-library/react';
import VsCards from './VsCards';

test('renders three comparison rows', () => {
  render(<VsCards />);
  expect(screen.getAllByTestId('vs-row').length).toBe(3);
});

test('covers the three named sins', () => {
  render(<VsCards />);
  expect(screen.getAllByText(/typography/i).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/social proof/i).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/call to action/i).length).toBeGreaterThan(0);
});

test('renders the CTA strip line', () => {
  render(<VsCards />);
  expect(screen.getByText(/my funnel actually looks like this/i)).toBeInTheDocument();
});
