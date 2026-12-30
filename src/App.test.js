import { fireEvent, render, screen } from '@testing-library/react';
jest.mock('./components/HeroSlider/HeroSlider', () => ({
  __esModule: true,
  default: () => 'Need a key cut? We can help.',
}));
import App from './App';

const renderAt = (path) => {
  window.history.replaceState({}, '', path);
  return render(<App />);
};

test('home renders all eight Mehraj services and service-specific WhatsApp links', () => {
  renderAt('/');

  expect(screen.getByText(/need a key cut/i)).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Electronic Key Programming' })).toBeInTheDocument();

  const enquiryLinks = screen.getAllByRole('link', { name: /enquire about .* on whatsapp/i });
  expect(enquiryLinks).toHaveLength(8);
  expect(enquiryLinks[0].getAttribute('href')).toContain('wa.me/971543306586');
  expect(decodeURIComponent(enquiryLinks[0].getAttribute('href'))).toContain('Key Cutting');
});

test('all home call links dial the new business number', () => {
  renderAt('/');

  const callLinks = screen.getAllByRole('link').filter((link) => link.getAttribute('href')?.startsWith('tel:'));
  expect(callLinks.length).toBeGreaterThan(0);
  callLinks.forEach((link) => expect(link.getAttribute('href')).toBe('tel:0581166941'));
  expect(screen.getByRole('link', { name: /call now/i })).toHaveAttribute('href', 'tel:0581166941');
});

test('service areas expose the approved address and maps link', () => {
  renderAt('/service-areas');

  expect(screen.getByRole('heading', { name: /al hyle, fujairah/i })).toBeInTheDocument();
  expect(screen.getByText('Opposite Big Mart, G Block')).toBeInTheDocument();
  expect(screen.getAllByRole('link', { name: /google maps/i })[0].getAttribute('href')).toContain('google.com/maps');
  const callLinks = screen.getAllByRole('link').filter((link) => link.getAttribute('href')?.startsWith('tel:'));
  expect(callLinks.length).toBeGreaterThan(0);
  callLinks.forEach((link) => expect(link.getAttribute('href')).toBe('tel:0581166941'));
});

test('contact form opens a correctly encoded WhatsApp enquiry', () => {
  renderAt('/contact');
  const callLinks = screen.getAllByRole('link').filter((link) => link.getAttribute('href')?.startsWith('tel:'));
  expect(callLinks.length).toBeGreaterThan(0);
  callLinks.forEach((link) => expect(link.getAttribute('href')).toBe('tel:0581166941'));
  const open = jest.spyOn(window, 'open').mockImplementation(() => null);

  fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'Atif' } });
  fireEvent.change(screen.getByLabelText(/service required/i), { target: { value: 'Car Lock Opening' } });
  fireEvent.change(screen.getByLabelText(/location \/ details/i), { target: { value: 'Al Hyle' } });
  fireEvent.click(screen.getByRole('button', { name: /send enquiry on whatsapp/i }));

  expect(open).toHaveBeenCalledTimes(1);
  expect(open.mock.calls[0][0]).toContain('wa.me/971543306586');
  const message = decodeURIComponent(open.mock.calls[0][0].split('text=')[1]);
  expect(message).toContain('Name: Atif');
  expect(message).toContain('Service: Car Lock Opening');
  expect(message).toContain('Location / Details: Al Hyle');
  open.mockRestore();
});
