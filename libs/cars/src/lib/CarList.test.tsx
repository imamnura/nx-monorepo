import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import CarList from './CarList.js';
import type { Car } from './types.js';

describe('CarList', () => {
  const cars: Car[] = [
    { id: 'car-1', brand: 'Toyota', model: 'Avanza', year: 2022, pricePerDay: 350000, transmission: 'AT' },
    { id: 'car-2', brand: 'Honda', model: 'Brio', year: 2021, pricePerDay: 300000, transmission: 'AT' },
  ];

  test('renders car items', () => {
    render(<CarList cars={cars} />);
    expect(screen.getByText(/Toyota Avanza/i)).toBeInTheDocument();
    expect(screen.getByText(/Honda Brio/i)).toBeInTheDocument();
    // there may be multiple cars with the same transmission, assert at least one exists
    expect(screen.getAllByText(/Transmission:\s*AT/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/\/hari/i).length).toBeGreaterThan(0);
  });

  test('renders correct number of "Pilih" buttons', () => {
    render(<CarList cars={cars} />);
    const buttons = screen.getAllByRole('button', { name: /pilih/i });
    expect(buttons.length).toBe(cars.length);
  });

  test('renders year and price for each car', () => {
    render(<CarList cars={cars} />);
    expect(screen.getByText(/2022/)).toBeInTheDocument();
    expect(screen.getByText(/2021/)).toBeInTheDocument();
    // price digits should appear (allow common formatting)
    expect(screen.getByText(/350000|350\.000|350,000/)).toBeInTheDocument();
    expect(screen.getByText(/300000|300\.000|300,000/)).toBeInTheDocument();
  });

  test('calls onOpenDetail when clicking an item container (first item)', async () => {
    const user = userEvent.setup();
    const onOpenDetail = vi.fn();

    render(<CarList cars={cars} onOpenDetail={onOpenDetail} />);

    await user.click(screen.getByText(/Toyota Avanza/i));
    
    expect(onOpenDetail).toHaveBeenCalledTimes(1);
    expect(onOpenDetail).toHaveBeenCalledWith('car-1');
  });

  test('calls onOpenDetail when clicking an item container (second item)', async () => {
    const user = userEvent.setup();
    const onOpenDetail = vi.fn();

    render(<CarList cars={cars} onOpenDetail={onOpenDetail} />);

    await user.click(screen.getByText(/Honda Brio/i));
    
    expect(onOpenDetail).toHaveBeenCalledTimes(1);
    expect(onOpenDetail).toHaveBeenCalledWith('car-2');
  });

  test('calls onSelect when clicking "Pilih" (first button)', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();

    render(<CarList cars={cars} onSelect={onSelect} />);

    const buttons = screen.getAllByRole('button', { name: /pilih/i });
    await user.click(buttons[0]);

    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith(cars[0]);
  });

  test('calls onSelect when clicking "Pilih" (second button)', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();

    render(<CarList cars={cars} onSelect={onSelect} />);

    const buttons = screen.getAllByRole('button', { name: /pilih/i });
    await user.click(buttons[1]);

    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith(cars[1]);
  });

  test('calls onSelect when pressing Enter on focused "Pilih" button', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();

    render(<CarList cars={cars} onSelect={onSelect} />);

    const buttons = screen.getAllByRole('button', { name: /pilih/i });
    (buttons[0] as unknown as { focus: () => void }).focus();
    await user.keyboard('{Enter}');

    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith(cars[0]);
  });

  test('gracefully handles missing callbacks (no errors when interacting)', async () => {
    const user = userEvent.setup();

    render(<CarList cars={cars} />);

    await user.click(screen.getByText(/Toyota Avanza/i));
    const buttons = screen.getAllByRole('button', { name: /pilih/i });
    await user.click(buttons[0]);

    expect(screen.getByText(/Toyota Avanza/i)).toBeInTheDocument();
  });

});
