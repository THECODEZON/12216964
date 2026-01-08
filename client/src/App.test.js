import React from 'react';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store } from './store/store';
import App from './App';
import 'jest-canvas-mock';

test('renders learn react link', () => {
  render(
    <Provider store={store}>
      <App />
    </Provider>
  );
  // Since we redirect to login, let's check for Login text. Use getAllByText as "Login" appears multiple times.
  const linkElements = screen.getAllByText(/Login/i);
  expect(linkElements.length).toBeGreaterThan(0);
});
