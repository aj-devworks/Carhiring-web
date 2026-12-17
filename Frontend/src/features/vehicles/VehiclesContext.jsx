import { createContext, useState } from "react";
import { vehicles as initialVehicles } from "./vehicles.mock";

export const VehiclesContext = createContext(null);

export function VehiclesProvider({ children }) {
  const [vehicles, setVehicles] = useState(initialVehicles);

  const addVehicle = (vehicle) => {
    setVehicles((prev) => [vehicle, ...prev]);
  };

  const updatePrice = (id, price) => {
    setVehicles((prev) =>
      prev.map((v) => (v.id === id ? { ...v, pricePerDay: Number(price) } : v)),
    );
  };

  const toggleAvailable = (id) => {
    setVehicles((prev) =>
      prev.map((v) => (v.id === id ? { ...v, available: !v.available } : v)),
    );
  };

  const removeVehicle = (id) => {
    setVehicles((prev) => prev.filter((v) => v.id !== id));
  };
  const setAvailability = (id, available) => {
    setVehicles((prev) =>
      prev.map((v) => (v.id === id ? { ...v, available } : v)),
    );
  };

  return (
    <VehiclesContext.Provider
      value={{
        vehicles,
        addVehicle,
        updatePrice,
        toggleAvailable,
        removeVehicle,
        setVehicles,
      }}
    >
      {children}
    </VehiclesContext.Provider>
  );
}
