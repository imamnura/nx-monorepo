export type TransactionStatus = 'PENDING' | 'PAID' | 'CANCELLED';

export type Transaction = {
  id: string;
  carName: string;
  date: string; // ISO date string sederhana
  total: number;
  status: TransactionStatus;
};
