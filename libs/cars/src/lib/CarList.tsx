// import styles from './cars.module.css';
import type { Car } from './types';

type Props = {
  cars: Car[];
  onSelect?: (car: Car) => void;
  onOpenDetail?: (carId: string) => void;
};



export function CarList({ cars, onSelect, onOpenDetail }: Props ) {
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      {cars.map((item) => (
        <div
          key={item.id}
          style={{
            border: '1px solid #ddd',
            borderRadius: 10,
            padding: 12,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            cursor: 'pointer',
          }}
          onClick={() => onOpenDetail?.(item.id)}
          >
          <div>
            <div style={{ fontWeight: 700}}>
              {item.brand} {item.model} ({item.year})
            </div>
            <div style={{ fontSize: 12, opacity: 0.8}}>
              Transmission: {item.transmission} - Rp{item.pricePerDay.toLocaleString('id-ID')}/hari
            </div>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect?.(item);
            }}
            style={{
              padding: '8px 12px',
              borderRadius: 8,
              border: '1px solid #ccc',
              cursor: 'pointer',
              background: 'white',
            }}>
              Pilih
          </button>
        </div>
        ))
      }
    </div>
  );
}

export default CarList;
