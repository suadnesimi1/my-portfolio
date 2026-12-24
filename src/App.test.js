import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Suad Nesimi portfolio navigation and hero', () => {
  render(<App />);
  expect(screen.getByRole('link', { name: /suad nesimi, home/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /software with purpose/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /explore selected work/i })).toHaveAttribute('href', '#projects');
});
