import { useContext } from "react";
import { VehiclesContext } from "../features/vehicles/VehiclesContext";

export function useVehicles() {
  const context = useContext(VehiclesContext);
  if (!context) {
    throw new Error("useVehicles must be used inside VehiclesProvider");
  }
  return context;
}
