import { Toaster } from "react-hot-toast";
import AppRoutes from "./routes/AppRoutes";
import { VehiclesProvider } from "./features/vehicles/VehiclesContext";
import { AuthProvider } from "./features/auth/AuthContext";
import { BookingsProvider } from "./features/booking/BookingsContext";

function App() {
  return (
    <AuthProvider>
      <VehiclesProvider>
        <BookingsProvider>
          <Toaster position="top-right" />
          <AppRoutes />
        </BookingsProvider>
      </VehiclesProvider>
    </AuthProvider>
  );
}

export default App;
