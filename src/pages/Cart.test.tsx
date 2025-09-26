import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';
import Cart from './Cart';
import { MemoryRouter } from 'react-router-dom';
import { CartItem } from '../types';

const mockStore = configureStore([]);

const product = {
  id: 1,
  title: 'Test Product',
  price: 100,
  description: 'A sample product',
  category: "men's clothing",
  image: 'https://via.placeholder.com/150',
  rating: { rate: 4.5, count: 10 },
};

const renderWithStore = (items: CartItem[]) => {
  const store = mockStore({
    cart: { items },
  });

  return render(
    <Provider store={store}>
      <MemoryRouter>
        <Cart />
      </MemoryRouter>
    </Provider>
  );
};

describe('Cart Component', () => {
  test('renders empty cart message', () => {
    renderWithStore([]);
    expect(screen.getByText(/No items/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /shop now/i })).toHaveAttribute(
      'href',
      '/'
    );
  });

  test('renders cart items with correct title and price', () => {
  renderWithStore([{ product, quantity: 2 }]);
  expect(screen.getByText(/Test Product/i)).toBeInTheDocument();
  expect(screen.getByText('$200.00')).toBeInTheDocument(); // 100 * 2
});




  test('shows correct total price', () => {
    renderWithStore([{ product, quantity: 3 }]);
    expect(screen.getByText(/Total: \$300.00/)).toBeInTheDocument();
  });

 

  test('has a Proceed to Checkout button', () => {
  renderWithStore([{ product, quantity: 1 }]);

  const checkoutLink = screen.getByRole('link', { name: /Proceed to Checkout/i });
  expect(checkoutLink).toHaveAttribute('href', '/checkout');
});


  test('has a Clear button', () => {
    renderWithStore([{ product, quantity: 1 }]);
    expect(screen.getByRole('button', { name: /Clear/i })).toBeInTheDocument();
  });
});
