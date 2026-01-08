import { Routes, Route, useNavigate, useParams } from "react-router-dom";
import { TransactionPage } from '@showroom-monorepo/transactions';
import { useMemo, useState } from "react";
import { HomePage, CarDetailPage, getCarById, type Car } from "@showroom-monorepo/cars";


function CarDetailRoute({ onBack, onSelect }: {
  onBack: () => void,
  onSelect: (car: Car) => void;
}) {
  const { id } = useParams<{ id: string }>();
  const car = id ? getCarById(id) ?? null : null;

  return <CarDetailPage car={car} onBack={onBack} onSelectCar={onSelect} />;
};

export function App() {
  const navigate = useNavigate();

  const [selectedCar, setSelectedCar] = useState<Car | null>(() => {
    const stored = sessionStorage.getItem('selectedCar');
    if (stored) {
      return JSON.parse(stored) as Car;
    }
    return null;
  })

  const selectedCarDTO = useMemo(() => {
    if (!selectedCar) return null;
    return {
      id: selectedCar.id,
      label: `${selectedCar.brand} ${selectedCar.model} (${selectedCar.year})`,
      pricePerDay: selectedCar.pricePerDay,
    }

  }, [selectedCar]);

  return (
    <div style={{ maxWidth: 920, margin: '0 auto', padding: 16 }}>
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              onGoToTransactions={() => navigate('/transactions')}
              onCarSelected={(car) => {
                setSelectedCar(car);
                sessionStorage.setItem('selectedCar', JSON.stringify(car));
                navigate('/transactions');
              }}
              onOpenDetail={(cardId) => navigate(`/cars/${cardId}`)}
            />
          }
        />
        <Route
          path="/transactions"
          element={<TransactionPage onBackHome={() => navigate('/')} selectedCar={selectedCarDTO} />}
        />
        <Route
          path="/cars/:id"
          element={
            <CarDetailRoute
              onBack={() => navigate('/')}
              onSelect={(car) => {
                setSelectedCar(car);
                sessionStorage.setItem('selectedCar', JSON.stringify(car));
                navigate('/transactions')
              }}
            />
          }
        />
      </Routes>
    </div>
  )
}