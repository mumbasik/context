/* eslint-disable react-refresh/only-export-components */
import { createContext, useReducer } from "react";
import reducerForUse from "../reducers/reducerForUse";

export const BookingContext = createContext();
export function BookingProvider({ children }) {
  const [booking, Set] = useReducer(reducerForUse(), {
    selectedEvent: null,
    selectedSeats: [],
    cartItems: [],
    showConfirmation: false,
  });
  return (
    <BookingContext.Provider value={[booking, Set]}>
      {children}
    </BookingContext.Provider>
  );
}
