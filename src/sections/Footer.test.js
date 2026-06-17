import { render, screen, fireEvent } from '@testing-library/react';
import Footer from './Footer';

test('renders the broken-CD logo image', () => {
  render(<Footer />);
  const img = screen.getByAltText(/enosiodi/i);
  expect(img).toHaveAttribute('src', '/cd-image.png');
});

test('clicking the logo scrolls to top', () => {
  const spy = jest.spyOn(window, 'scrollTo').mockImplementation(() => {});
  render(<Footer />);
  fireEvent.click(screen.getByAltText(/enosiodi/i));
  expect(spy).toHaveBeenCalledWith(expect.objectContaining({ top: 0 }));
  spy.mockRestore();
});

test('has no youtube link', () => {
  const { container } = render(<Footer />);
  const links = Array.from(container.querySelectorAll('a')).map((a) => a.getAttribute('href') || '');
  expect(links.some((h) => /youtube/i.test(h))).toBe(false);
});
