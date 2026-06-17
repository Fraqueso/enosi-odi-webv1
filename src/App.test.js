jest.mock('gsap', () => ({ gsap: { registerPlugin: jest.fn() } }));
jest.mock('gsap/ScrollTrigger', () => ({ ScrollTrigger: {} }));
jest.mock('./animations/useSnapTimeline', () => ({ useSnapTimeline: jest.fn() }));
jest.mock('./animations/useRoastReveals', () => ({ useRoastReveals: jest.fn() }));
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the full funnel arc in order', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /does your funnel look like this\?/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /mine don't\./i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /i'll fix your ugly funnel\./i })).toBeInTheDocument();
  expect(screen.getByText(/still loading what they actually do/i)).toBeInTheDocument();
});
