import { createContext, useCallback, useEffect, useState } from "react";
import client from "../../api/client";

export const VehiclesContext = createContext(null);

export function VehiclesProvider({ children }) {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refresh = useCallback(async () => {
    try {
      const { data } = await client.get("/vehicles");
      setVehicles(data.vehicles);
      setError(null);
    } catch {
      setError("Could not load vehicles. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return (
    <VehiclesContext.Provider value={{ vehicles, loading, error, refresh }}>
      {children}
    </VehiclesContext.Provider>
  );
}
