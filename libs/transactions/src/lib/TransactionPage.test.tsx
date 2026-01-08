import { render, screen } from '@testing-library/react';
import {TransactionPage} from './TransactionPage';
import userEvent from '@testing-library/user-event';

describe('TransactionPage', () => {
    test('shows empty state when no selected car', async () => {
        const user = userEvent.setup();
        const onBackHome = vi.fn();

        render(<TransactionPage selectedCar={null} onBackHome={onBackHome} />);

        expect(screen.getByRole('heading', { name: /transaksi/i })).toBeInTheDocument();
        expect(screen.getByText(/belum ada mobil yang dipilih/i)).toBeInTheDocument();

        const backBtn = screen.getByRole('button', { name: /kembali ke home/i });
        await user.click(backBtn);

        expect(onBackHome).toHaveBeenCalledTimes(1);
    });

    test('shows transaction details when a car is selected', () => {
        const mockCar = {
            id: 'car-1',
            label: 'Toyota Avanza',
            pricePerDay: 200000000,
        };
        const onBackHome = vi.fn();

        render(<TransactionPage selectedCar={mockCar} onBackHome={onBackHome} />);
        console.log('screen debug:', screen)  // DEBUG LINE

        expect(screen.getByRole('heading', { name: /transaksi/i })).toBeInTheDocument();
        expect(screen.getByText(/Toyota Avanza/i)).toBeInTheDocument();
        expect(screen.getByText(/200\.000\.000|200,000,000/)).toBeInTheDocument();
    });

    it('renders a transaction row based on selected car', () => {
    render(<TransactionPage
        selectedCar={{
          id: 'c1',
          label: 'Toyota Avanza (2022)',
          pricePerDay: 350000,
        }}
      />
    );

    // Heading
    expect(screen.getByRole('heading', { name: /transaksi/i })).toBeInTheDocument();

    // Table headers
    expect(screen.getByText('Mobil')).toBeInTheDocument();
    expect(screen.getByText('Status')).toBeInTheDocument();

    // Derived content
    expect(screen.getByText(/Toyota Avanza \(2022\)/i)).toBeInTheDocument();
    expect(screen.getByText(/PENDING/i)).toBeInTheDocument();

    // Amount format (IDR) - tidak perlu exact string, cukup mengandung angka
    expect(screen.getByText(/350\.000|350,000/)).toBeInTheDocument();
  });
});