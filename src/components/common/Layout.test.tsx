import { render, screen } from '@testing-library/react';
import Layout from './Layout';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';
import '@testing-library/jest-dom';


jest.mock('react-router-dom', () => ({
  Link: ({ children, to }: any) => <a href={to}>{children}</a>,
  BrowserRouter: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

const mockStore = configureStore([]);

test('renders children inside layout', () => {
  const store = mockStore({ cart: { items: [] } }); 
  render(
    <Provider store={store}>
      <Layout>
        <div>Test Content</div>
      </Layout>
    </Provider>
  );

  expect(screen.getByText(/Test Content/i)).toBeInTheDocument();
});
