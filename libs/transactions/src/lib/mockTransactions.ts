import type { Transaction } from './types';

export const mockTransactions: Transaction[] = [
  { id: 't1', carName: 'Toyota Avanza 2022', date: '2026-01-05', total: 350_000, status: 'PAID' },
  { id: 't2', carName: 'Honda Brio 2021', date: '2026-01-06', total: 300_000, status: 'PENDING' },
  { id: 't3', carName: 'Suzuki Ertiga 2020', date: '2026-01-07', total: 320_000, status: 'CANCELLED' },
];
