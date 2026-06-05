import { render, screen } from '@testing-library/react';
import App from './App';

// Mock Firebase initialization to prevent errors during testing
jest.mock('./firebase', () => ({
  app: {},
  analytics: {},
  auth: {
    signInAnonymously: jest.fn(() => Promise.resolve({})),
    onAuthStateChanged: jest.fn(),
  },
  functions: {},
}));

test('renders AI YouTube Timestamps header', () => {
  render(<App />);
  const headerElement = screen.getByText(/AI YouTube Timestamps/i);
  expect(headerElement).toBeInTheDocument();
});
