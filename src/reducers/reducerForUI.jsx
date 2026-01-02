export default function reducerForUI(state, action) {
  switch (action.type) {
    case "SELECT_EVENT": {
      const event = action.payload;

      return {
        ...state,
        selectedEvent: event,
        seats: event.seats ?? [],
        selectedSeats: [],
        currentView: "seat-selection",
      };
    }

    case "TOGGLE_SEAT": {
      const seat = action.payload;

      // защита: нельзя выбирать места без события
      if (!state.selectedEvent) return state;

      // защита: если место недоступно — не выбираем
      if (seat.available === false) return state;

      const exists = state.selectedSeats.some((s) => s.id === seat.id);

      return {
        ...state,
        selectedSeats: exists
          ? state.selectedSeats.filter((s) => s.id !== seat.id)
          : [...state.selectedSeats, seat],
      };
    }

    case "ADD_TO_CART": {
      if (!state.selectedEvent) return state;
      if (state.selectedSeats.length === 0) return state;

      const enrichedSeats = state.selectedSeats.map((seat) => ({
        ...seat,
        // делаем уникальный id для корзины (важно!)
        id: `${state.selectedEvent.id}-${seat.id}`,
        eventId: state.selectedEvent.id,
        eventTitle: state.selectedEvent.title,
        date: state.selectedEvent.date,
        time: state.selectedEvent.time,
        location: state.selectedEvent.location,
      }));

      return {
        ...state,
        cartItems: [...state.cartItems, ...enrichedSeats],
        selectedSeats: [],
        selectedEvent: null,
        seats: [],
        currentView: "cart",
      };
    }

    case "REMOVE_FROM_CART": {
      const id = action.payload;
      return {
        ...state,
        cartItems: state.cartItems.filter((item) => item.id !== id),
      };
    }

    case "CONFIRM_BOOKING":
      return {
        ...state,
        currentView: "booking-confirmation",
      };

    case "NEW_BOOKING":
      return {
        ...state,
        currentView: "event-list",
        selectedEvent: null,
        seats: [],
        selectedSeats: [],
        cartItems: [],
      };

    case "BACK":
      return {
        ...state,
        currentView: "event-list",
        selectedEvent: null,
        seats: [],
        selectedSeats: [],
      };

    default:
      return state;
  }
}
