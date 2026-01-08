import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { HomePage } from './HomePage';
import { vi } from 'vitest';

describe('HomePage', () => {
  it('renders title and CTA', () => {
    render(<HomePage />);
    expect(screen.getByRole('heading', { name: /showroom mobil/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /lihat transaksi/i })).toBeInTheDocument();
  });

  it('calls onGoToTransactions when CTA clicked', async () => {
    const user = userEvent.setup();
    const onGoToTransactions = vi.fn();

    render(<HomePage onGoToTransactions={onGoToTransactions} />);

    await user.click(screen.getByRole('button', { name: /lihat transaksi/i }));
    expect(onGoToTransactions).toHaveBeenCalledTimes(1);
  });
});
