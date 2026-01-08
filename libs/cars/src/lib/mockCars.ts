import type { Car } from './types';

export const mockCars: Car[] = [
  {
    id: 'c1',
    brand: 'Toyota',
    model: 'Avanza',
    year: 2022,
    pricePerDay: 350_000,
    transmission: 'AT',
  },
  {
    id: 'c2',
    brand: 'Honda',
    model: 'Brio',
    year: 2021,
    pricePerDay: 300_000,
    transmission: 'AT',
  },
  {
    id: 'c3',
    brand: 'Suzuki',
    model: 'Ertiga',
    year: 2020,
    pricePerDay: 320_000,
    transmission: 'MT',
  },
];
