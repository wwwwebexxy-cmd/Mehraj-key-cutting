import { render, screen } from '@testing-library/react';
jest.mock('./components/HeroSlider/HeroSlider', () => ({
  __esModule: true,
  default: () => 'Need a key cut? We can help.',
}));
import App from './App';

beforeAll(() => {
  if (!window.IntersectionObserver) {
    window.IntersectionObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
});

test('renders the Mehraj home page, service list, and contact links', () => {
  window.history.replaceState({}, '', '/');
  render(<App />);

  expect(screen.getByText(/need a key cut/i)).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Electronic Key Programming' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /call now/i }).getAttribute('href')).toBe('tel:+971543306586');
  expect(screen.getByRole('link', { name: /whatsapp/i }).getAttribute('href')).toContain('wa.me/971543306586');
});
