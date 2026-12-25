import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';
const calculate = () => fireEvent.click(screen.getByRole('button', { name: 'Calculate Total Income' }));
const dateInputs = container => container.querySelectorAll('input[type="date"]');
test('date mode requires both dates and rejects reversed ranges without losing input', () => {
  const { container } = render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Show Date Range' }));
  calculate();
  expect(screen.getByRole('alert')).toHaveTextContent('Job 1: Enter both');
  let [start, end] = dateInputs(container);
  fireEvent.change(start, { target: { value: '2026-12-20' } });
  calculate();
  expect(screen.getByRole('alert')).toHaveTextContent('Enter both');
  fireEvent.change(end, { target: { value: '2026-12-19' } });
  calculate();
  expect(screen.getByRole('alert')).toHaveTextContent('End date must');
  expect(start).toHaveValue('2026-12-20');
  fireEvent.change(end, { target: { value: '2026-12-20' } });
  calculate();
  expect(screen.queryByRole('alert')).toBeNull();
});
test('manual hours still calculate after hiding an invalid date range', () => {
  const { container } = render(<App />);
  fireEvent.change(screen.getByPlaceholderText('Enter hourly wage'), { target: { value: '25' } });
  fireEvent.change(screen.getByPlaceholderText('Enter hours per day'), { target: { value: '4' } });
  calculate();
  expect(container.querySelector('.result')).toHaveTextContent('$100.00');
  fireEvent.click(screen.getByRole('button', { name: 'Show Date Range' }));
  calculate();
  expect(screen.getByRole('alert')).toHaveTextContent('Enter both');
  expect(container.querySelector('.result')).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'Hide Date Range' }));
  calculate();
  expect(screen.queryByRole('alert')).toBeNull();
  expect(container.querySelector('.result')).toHaveTextContent('$100.00');
});
test('multiple jobs show separate date errors', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Add Job' }));
  screen.getAllByRole('button', { name: 'Show Date Range' }).forEach(button => fireEvent.click(button));
  calculate();
  expect(screen.getAllByRole('alert')).toHaveLength(2);
  expect(screen.getAllByRole('alert')[1]).toHaveTextContent('Job 2');
});

test('removing an invalid job does not transfer its error to a valid job', () => {
  const { container } = render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Add Job' }));
  screen.getAllByRole('button', { name: 'Show Date Range' }).forEach(button => fireEvent.click(button));
  const dates = dateInputs(container);
  fireEvent.change(dates[2], { target: { value: '2026-12-19' } });
  fireEvent.change(dates[3], { target: { value: '2026-12-20' } });
  calculate();
  expect(screen.getByRole('alert')).toHaveTextContent('Job 1');
  fireEvent.click(container.querySelector('.remove-icon-btn'));
  expect(screen.queryByRole('alert')).toBeNull();
  expect(screen.getByRole('heading', { name: 'Job 2' })).toBeInTheDocument();
});
