import { useContext } from "react";
import { UIcontext } from "./contexts/contextForUI.jsx";

import EventList from "./components/EventList.jsx";
import SeatSelection from "./components/SeatSelection.jsx";
import Cart from "./components/Cart.jsx";
import BookingConfirmation from "./components/BookingConfirmation.jsx";

import "./App.css";

export default function App() {
  const [ui, dispatch] = useContext(UIcontext);

  switch (ui.currentView) {
    case "event-list":
      return (
        <EventList
          events={ui.events}
          onEventSelect={(event) =>
            dispatch({ type: "SELECT_EVENT", payload: event })
          }
        />
      );

    case "seat-selection":
      return (
        <SeatSelection
          event={ui.selectedEvent}
          seats={ui.seats}
          selectedSeats={ui.selectedSeats}
          onSeatSelect={(seat) =>
            dispatch({ type: "TOGGLE_SEAT", payload: seat })
          }
          onBack={() => dispatch({ type: "BACK" })}
          onAddToCart={() => dispatch({ type: "ADD_TO_CART" })}
          canAddToCart={ui.selectedSeats.length > 0}
        />
      );

    case "cart":
      return (
        <Cart
          items={ui.cartItems}
          onRemoveItem={(id) =>
            dispatch({ type: "REMOVE_FROM_CART", payload: id })
          }
          onConfirmBooking={() => dispatch({ type: "CONFIRM_BOOKING" })}
        />
      );

    case "booking-confirmation":
      return (
        <BookingConfirmation
          items={ui.cartItems}
          onNewBooking={() => dispatch({ type: "NEW_BOOKING" })}
        />
      );

    default:
      return <div style={{ padding: 20 }}>Unknown view: {ui.currentView}</div>;
  }
}
