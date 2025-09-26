import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';
import Header from './Header';
import '@testing-library/jest-dom';


jest.mock('react-router-dom', () => ({
  Link: ({ children, to }: any) => <a href={to}>{children}</a>,
}));

const mockStore = configureStore([]);

test('renders header, cart count and drawer', () => {
  const store = mockStore({ cart: { items: [{ quantity: 3 }] } });

  render(
    <Provider store={store}>
      <Header />
    </Provider>
  );

  
  expect(screen.getByText(/E-Shop/i)).toBeInTheDocument();

  
  expect(screen.getByText('3')).toBeInTheDocument();

  fireEvent.click(screen.getByLabelText(/menu/i));

  
  expect(screen.getByText(/Categories/i)).toBeInTheDocument();
});
