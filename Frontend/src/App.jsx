import { Toaster } from "react-hot-toast";
import AppRoutes from "./routes/AppRoutes";
import { VehiclesProvider } from "./features/vehicles/VehiclesContext";
import { AuthProvider } from "./features/auth/AuthContext";

function App() {
  return (
    <AuthProvider>
      <VehiclesProvider>
        <Toaster position="top-right" />
        <AppRoutes />
      </VehiclesProvider>
    </AuthProvider>
  );
}

export default App;
