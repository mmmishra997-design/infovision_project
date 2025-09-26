import { render, screen, fireEvent } from '@testing-library/react';
import ProductCard from './ProductCard';
import '@testing-library/jest-dom';
import { Product } from '../types';


jest.mock('react-router-dom', () => ({
  Link: ({ children, to }: any) => <a href={to}>{children}</a>,
}));


const sampleProduct: Product = {
  id: 1,
  title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
  price: 109.95,
  description:
    "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
  category: "men's clothing",
  image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
  rating: { rate: 3.9, count: 120 },
};

describe('ProductCard', () => {
  test('renders product details correctly', () => {
    render(<ProductCard product={sampleProduct} />);

   
    expect(
      screen.getByText(/Fjallraven - Foldsack No. 1 Backpack/i)
    ).toBeInTheDocument();

    
    expect(screen.getByText('$109.95')).toBeInTheDocument();

    
    expect(screen.getByText(/3.9 \(120\)/i)).toBeInTheDocument();

    
    expect(
      screen.getByAltText(/Fjallraven - Foldsack No. 1 Backpack/i)
    ).toBeInTheDocument();
  });

  test('"View" button links to correct product URL', () => {
    render(<ProductCard product={sampleProduct} />);
    
    
    const viewButton = screen.getByText(/view/i);
    expect(viewButton.closest('a')).toHaveAttribute('href', '/product/1');
  });

  test('"Add" button calls onAdd handler', () => {
    const onAddMock = jest.fn();
    render(<ProductCard product={sampleProduct} onAdd={onAddMock} />);

    const addButton = screen.getByRole('button', { name: /add/i });
    fireEvent.click(addButton);

    expect(onAddMock).toHaveBeenCalledTimes(1);
  });

  test('"Add" button is disabled if no onAdd provided', () => {
    render(<ProductCard product={sampleProduct} />);

    const addButton = screen.getByRole('button', { name: /add/i });
    expect(addButton).toBeDisabled();
  });
});
