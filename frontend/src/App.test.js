import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders login page heading', () => {
  // Use getAllByText because "Login" appears in heading and button
  render(<App />);
  const headingElement = screen.getByRole('heading', { name: /Login/i });
  expect(headingElement).toBeInTheDocument();
});
