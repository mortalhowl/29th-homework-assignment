import { configureStore } from "@reduxjs/toolkit";
import seatReducer from "../features/seat/seatSlice";

export const store = configureStore({
  reducer: {
    seat: seatReducer,
  },
});
