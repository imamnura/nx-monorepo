// import { mockTransactions } from "./mockTransactions";

type SelectedCarDTO = {
  id: string;
  label: string;       // contoh: "Toyota Avanza (2022)"
  pricePerDay: number; // untuk contoh nominal transaksi
};

type Props = {
    onBackHome?: () => void;
    selectedCar: SelectedCarDTO | null;
};

export function TransactionsPage({ onBackHome, selectedCar }: Props) {

    if (!selectedCar) {
        return (
            <div style={{ display: 'grid', gap: 12 }}>
                <h1 style={{ margin: 0 }}>Transaksi</h1>
                <p style={{ margin: 0, opacity: 0.8 }}>
                Belum ada mobil yang dipilih. Silakan pilih mobil di halaman Home.
                </p>
                <button
                type="button"
                onClick={onBackHome}
                style={{
                    padding: '8px 12px',
                    borderRadius: 8,
                    border: '1px solid #ccc',
                    cursor: 'pointer',
                    background: 'white',
                    width: 'fit-content',
                }}
                >
                Kembali ke Home
                </button>
            </div>
        );
    }

    const today = new Date().toISOString().slice(0, 10);
    const transaction = {
        id: `t-${selectedCar.id}-${today}`,
        carName: selectedCar.label,
        date: today,
        total: selectedCar.pricePerDay,
        status: 'PENDING' as const,
    }
    

    return (
        <div style={{ display: 'grid', gap: 16}}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
                <div>
                    <h1 style={{ margin: '0'}}>Transaksi</h1>
                    <p style={{ margin: '6px 0 0', opacity: 0.8}}>
                        Contoh daftar transaksi
                    </p>
                </div>

                <button
                    type="button"
                    onClick={onBackHome}
                    style={{
                        padding: '8px 12px',
                        borderRadius: 8,
                        border: '1px solid #ccc',
                        cursor: 'pointer',
                        background: 'white',
                    }}
                >
                    Kembali ke home
                </button>
            </div>

            <div style={{ overflowX: 'auto'}}>
                <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 520 }}>
                    <thead>
                        <tr>
                            {['ID', 'Mobil', 'Tanggal', 'Total', 'Status'].map((h) => (
                                <th
                                key={h}
                                style={{
                                    textAlign: 'left',
                                    padding: 10,
                                    borderBottom: '1px solid #ddd',
                                    fontSize: 12,
                                    opacity: 0.9,
                                }}
                                >
                                {h}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                            <tr>
                                <td style={{ padding: 10, borderBottom: '1px solid #f0f0f0' }}>{transaction.id}</td>
                                <td style={{ padding: 10, borderBottom: '1px solid #f0f0f0' }}>{transaction.carName}</td>
                                <td style={{ padding: 10, borderBottom: '1px solid #f0f0f0' }}>{transaction.date}</td>
                                <td style={{ padding: 10, borderBottom: '1px solid #f0f0f0' }}>
                                Rp{transaction.total.toLocaleString('id-ID')}
                                </td>
                                <td style={{ padding: 10, borderBottom: '1px solid #f0f0f0' }}>{transaction.status}</td>
                            </tr>
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export const TransactionPage = TransactionsPage;