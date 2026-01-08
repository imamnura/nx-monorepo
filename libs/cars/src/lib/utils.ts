import { mockCars } from "../lib/mockCars.js";
import type { Car } from "../lib/types.js";

export function getCarById(id: string): Car | undefined {
    return mockCars.find((car) => car.id === id);
}
