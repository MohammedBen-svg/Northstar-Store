import mockReact from 'react';
import { render, screen } from '@testing-library/react';
import Home from './ComputerStore/Home';
import { CartProvider } from './ComputerStore/CartContext';

jest.mock('react-router-dom', () => ({
  Link: ({ to, children, ...props }) => mockReact.createElement('a', { href: to, ...props }, children),
}), { virtual: true });

test('renders the Northstar laptop collection', () => {
  render(<CartProvider><Home /></CartProvider>);
  expect(screen.getByRole('heading', { name: /find your next great machine/i })).toBeInTheDocument();
  expect(screen.getByRole('searchbox', { name: /search laptops/i })).toBeInTheDocument();
});
