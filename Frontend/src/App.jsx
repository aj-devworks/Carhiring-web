import { Toaster } from "react-hot-toast";
import AppRoutes from "./routes/AppRoutes";
import { VehiclesProvider } from "./features/vehicles/VehiclesContext";

function App() {
  return (
    <VehiclesProvider>
      <Toaster position="top-right" />
      <AppRoutes />
    </VehiclesProvider>
  );
}

export default App;
