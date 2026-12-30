import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

function enterRange(card, start, end, wage, hours) {
  const job = within(card);
  fireEvent.change(job.getByPlaceholderText('Enter hourly wage'), { target: { value: wage } });
  fireEvent.click(job.getByRole('button', { name: 'Show Date Range' }));
  const [from, to] = card.querySelectorAll('input[type="date"]');
  fireEvent.change(from, { target: { value: start } });
  fireEvent.change(to, { target: { value: end } });
  fireEvent.change(job.getByPlaceholderText('Hours per day'), { target: { value: hours } });
  fireEvent.click(job.getByRole('checkbox', { name: 'Sunday' }));
}

test.each([
  ['2026-01-05', '$160.00'], // Monday
  ['2026-01-04', '$0.00'],   // Sunday
])('counts a single day on %s with Sundays excluded', (date, income) => {
  const { container } = render(<App />);
  enterRange(container, date, date, '20', '8');
  fireEvent.click(screen.getByRole('button', { name: 'Calculate Total Income' }));
  expect(screen.getByRole('heading', { name: 'Total Income: ' + income })).toBeInTheDocument();
});

test('counts both endpoints across the spring and fall clock changes in New York', () => {
  const { container } = render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Add Job' }));
  const [first, second] = container.querySelectorAll('.job-card');
  enterRange(first, '2026-03-07', '2026-03-09', '25', '6');
  enterRange(second, '2026-10-31', '2026-11-03', '15', '4');
  fireEvent.click(screen.getByRole('button', { name: 'Calculate Total Income' }));

  expect(screen.getByText('Job 1 Income: $300.00')).toBeInTheDocument();
  expect(screen.getByText('Job 2 Income: $180.00')).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Total Income: $480.00' })).toBeInTheDocument();
});
