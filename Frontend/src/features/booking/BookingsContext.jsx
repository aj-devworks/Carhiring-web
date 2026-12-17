import { createContext, useState } from "react";

export const BookingsContext = createContext(null);

export function BookingsProvider({ children }) {
  const [bookings, setBookings] = useState([]);

  // Mock for now. The backend will store and number bookings later.
  const addBooking = (booking) => {
    const newBooking = {
      id: Date.now(),
      reference: "OR-" + Math.random().toString(36).slice(2, 8).toUpperCase(),
      createdAt: new Date().toISOString(),
      ...booking,
    };
    setBookings((prev) => [newBooking, ...prev]);
    return newBooking;
  };

  return (
    <BookingsContext.Provider value={{ bookings, addBooking }}>
      {children}
    </BookingsContext.Provider>
  );
}
