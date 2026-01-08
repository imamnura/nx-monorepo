import type { Car } from './types';

type Props = {
    car: Car | null;
    onBack?: () => void;
    onSelectCar?: (car: Car) => void;
};

export function CarDetailPage({ car, onBack, onSelectCar }: Props) {
    if (!car) {
        return (
            <div style={{ display: 'grid', gap: 12}}>
                <h1 style={{ margin: 0}}>Detail Mobil</h1>
                <p style={{ margin: 0, opacity: 0.8}}>Mobil tidak ditemukan</p>
                <button type='button' onClick={onBack}
                style={{
                    padding: '8px 12px',
                    borderRadius: 8,
                    border: '1px solid #ccc',
                    cursor: 'pointer',
                    background: 'white',
                    width: 'fit-content',
                }}>Kembali</button>
            </div>
        );
    }

    return (
        <div style={{ display: 'grid', gap: 16}}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ margin: 0}}>{car.brand} {car.model}</h1>
                    <p style={{ margin: '6px 0 0', opacity: 0.8 }}>
                        Tahun {car.year} • Transmisi {car.transmission}
                    </p>
                </div>
                <button
                    type="button"
                    onClick={onBack}
                    style={{
                        padding: '8px 12px',
                        borderRadius: 8,
                        border: '1px solid #ccc',
                        cursor: 'pointer',
                        background: 'white',
                    }}
                    >
                    Kembali
                </button>
            </div>

            <div style={{ border: '1px solid #ddd', borderRadius: 12, padding: 16 }}>
                <div style={{ display: 'grid', gap: 10 }}>
                    <div>
                        <div style={{ fontSize: 12, opacity: 0.8 }}>Harga per hari</div>
                        <div style={{ fontSize: 18, fontWeight: 700 }}>
                        Rp{car.pricePerDay.toLocaleString('id-ID')}
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: 10 }}>
                        <button
                        type="button"
                        onClick={() => onSelectCar?.(car)}
                        style={{
                            padding: '10px 14px',
                            borderRadius: 10,
                            border: '1px solid #333',
                            cursor: 'pointer',
                            background: '#111',
                            color: 'white',
                        }}
                        >
                        Pilih mobil ini
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}