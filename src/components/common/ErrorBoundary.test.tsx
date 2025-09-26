import { render, screen, fireEvent } from '@testing-library/react';
import ErrorBoundary from './ErrorBoundary';
import '@testing-library/jest-dom';

describe('ErrorBoundary', () => {
  test('renders children normally when no error occurs', () => {
    render(
      <ErrorBoundary>
        <div>Normal Content</div>
      </ErrorBoundary>
    );

    expect(screen.getByText(/Normal Content/i)).toBeInTheDocument();
  });

  test('shows error message when child throws an error', () => {
    const ProblemChild = () => {
      throw new Error('Test error');
    };

    render(
      <ErrorBoundary>
        <ProblemChild />
      </ErrorBoundary>
    );

   
    expect(screen.getByText(/Something went wrong/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Try again/i })).toBeInTheDocument();
  });

  test('resets after clicking "Try again"', () => {
    let throwError = true;

    const ProblemChild = () => {
      if (throwError) throw new Error('Test error');
      return <div>Recovered Content</div>;
    };

    render(
      <ErrorBoundary>
        <ProblemChild />
      </ErrorBoundary>
    );

   
    expect(screen.getByText(/Something went wrong/i)).toBeInTheDocument();

   
    fireEvent.click(screen.getByRole('button', { name: /Try again/i }));

    
    throwError = false;

    
    render(
      <ErrorBoundary>
        <ProblemChild />
      </ErrorBoundary>
    );

    expect(screen.getByText(/Recovered Content/i)).toBeInTheDocument();
  });
});
