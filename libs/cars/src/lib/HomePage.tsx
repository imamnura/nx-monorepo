import CardList from './CarList.js';
import { mockCars } from './mockCars';
import type { Car } from './types';

type Props = {
    onGoToTransactions?: () => void;
    onCarSelected?: (car: Car) => void;
    onOpenDetail?: (carId: string) => void;
};

export function HomePage({ onGoToTransactions, onCarSelected, onOpenDetail}: Props) {
    return (
        <div style={{ display: 'grid', gap: 16}}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
                <div>
                    <h1 style={{ margin: 0}}>Showroom Mobil</h1>
                    <p style={{ margin: '6px 0 0', opacity: 0.8}}>
                        Daftar mobil tersedia
                    </p>
                </div>

                <button
                    type='button'
                    onClick={onGoToTransactions}
                    style={{
                        padding: '8px 12px',
                        borderRadius: 8,
                        border: '1px solid #ccc',
                        cursor: 'pointer',
                        background: 'white',
                    }}>
                        Lihat Transaksi
                </button>
            </div>

            <CardList cars={mockCars} onSelect={onCarSelected} onOpenDetail={onOpenDetail} />
        </div>
    )
}