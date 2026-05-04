import { render, screen, fireEvent } from '@testing-library/react';
import App from './App.jsx';

test('renders the portfolio landing page', () => {
  render(<App />);
  expect(screen.getByText(/creative agency/i)).toBeInTheDocument();
  expect(screen.getByText(/recent projects/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/filter by keyword/i)).toBeInTheDocument();
});

test('adds a new project and shows it in the list', () => {
  render(<App />);
  fireEvent.change(screen.getByLabelText(/project title/i), { target: { value: 'New launch' } });
  fireEvent.change(screen.getByLabelText(/description/i), { target: { value: 'A new launch project' } });
  fireEvent.click(screen.getByText(/add project/i));
  expect(screen.getByRole('heading', { name: /new launch/i })).toBeInTheDocument();
});

test('filters projects using search', () => {
  render(<App />);
  fireEvent.change(screen.getByLabelText(/filter by keyword/i), { target: { value: 'nova' } });
  expect(screen.getByText(/brand refresh for nova/i)).toBeInTheDocument();
  expect(screen.queryByText(/campaign visuals/i)).not.toBeInTheDocument();
});
