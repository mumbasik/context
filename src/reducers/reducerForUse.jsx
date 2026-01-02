export default function reducerForUse() {
  return function bookingReducer(state, action) {
    switch (action.type) {
      case "SELECT_EVENT":
        return {
          ...state,
          selectedEvent: action.payload,
          selectedSeats: [],
        };
      case "TOGGLE_SEAT": {
        const seat = action.payload;

        if (!state.selectedEvent) return state;

        const isAlreadySelected = state.selectedSeats.some(
          (s) => s.id === seat.id
        );
        if (isAlreadySelected) {
          return {
            ...state,
            selectedSeats: state.selectedSeats.filter((s) => s.id !== seat.id),
          };
        }
        return {
          ...state,
          selectedSeats: [...state.selectedSeats, seat],
        };
      }
      case "ADD_TO_CART": {
        if (state.selectedSeats.length === 0) return state;

        const newCartItems = state.selectedSeats.map((seat) => ({
          id: `${state.selectedEvent.id}-${seat.id}`,
          eventId: state.selectedEvent.id,
          eventTitle: state.selectedEvent.title,
          seatId: seat.id,
          row: seat.row,
          number: seat.number,
          price: seat.price,
          date: state.selectedEvent.date,
          time: state.selectedEvent.time,
        }));
        return {
          ...state,
          cartItems: [...state.cartItems, ...newCartItems],
          selectedSeats: [],
          selectedEvent: null,
        };
      }
      case "REMOVE_FROM_CART":
        return {
          ...state,
          cartItems: state.cartItems.filter(
            (item) => item.id !== action.payload
          ),
        };
      case "CONFIRM_BOOKING":
        return {
          ...state,
          showConfirmation: true,
        };

      case "RESET_BOOKING":
        return {
          ...state,
          cartItems: [],
          showConfirmation: false,
        };
      default:
        return state;
    }
  };
}
