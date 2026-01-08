export type TransactionStatus = 'PENDING' | 'PAID' | 'CANCELLED';

export type Transaction = {
    id: string;
    carName: string;
    date: string;
    total: number;
    status: TransactionStatus;
};