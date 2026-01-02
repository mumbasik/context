/* eslint-disable react-refresh/only-export-components */
import { createContext, useReducer } from "react";
import reducerForUI from "../reducers/reducerForUI.jsx";

export const UIcontext = createContext(null);

const initialState = {
  currentView: "event-list",
  events: [
    {
      id: 1,
      title: "Концерт: Рок-група",
      date: "2023-12-15",
      time: "20:00",
      location: "Велика Арена",
      price: 50,
      image: "https://placehold.co/300x200",
      seats: Array.from({ length: 64 }, (_, i) => ({
        id: i + 1,
        row: Math.floor(i / 8) + 1,
        number: (i % 8) + 1,
        available: Math.random() > 0.3,
        price: 50,
      })),
    },
    {
      id: 2,
      title: "Фільм: Герой бойовика",
      date: "2023-12-16",
      time: "19:30",
      location: "Кіно Сіті",
      price: 12,
      image: "https://placehold.co/300x200",
      seats: Array.from({ length: 48 }, (_, i) => ({
        id: i + 1,
        row: Math.floor(i / 8) + 1,
        number: (i % 8) + 1,
        available: Math.random() > 0.3,
        price: 12,
      })),
    },
    {
      id: 3,
      title: "Театр: Класична п'єса",
      date: "2023-12-17",
      time: "18:00",
      location: "Королівський театр",
      price: 35,
      image: "https://placehold.co/300x200",
      seats: Array.from({ length: 100 }, (_, i) => ({
        id: i + 1,
        row: Math.floor(i / 10) + 1,
        number: (i % 10) + 1,
        available: Math.random() > 0.3,
        price: 35,
      })),
    },
  ],
  selectedEvent: null,
  seats: [],
  selectedSeats: [],
  cartItems: [],
};

export function UIProvider({ children }) {
  const [state, dispatch] = useReducer(reducerForUI, initialState);

  console.log("UIProvider state:", state);

  return (
    <UIcontext.Provider value={[state, dispatch]}>
      {children}
    </UIcontext.Provider>
  );
}
