import { createSlice } from "@reduxjs/toolkit";
import data from "../../data/data.json";

const initialState = {
  seatData: data,
  seatCart: [],
};

export const seatSlice = createSlice({
  name: "seatReducer",
  initialState,
  reducers: {
    // ko cần phải clone array vì redux có cơ chế mutating
    toggleSeat: (state, action) => {
      const seat = action.payload;
      const index = state.seatCart.findIndex((s) => s.soGhe === seat.soGhe);
      if (index !== -1) {
        state.seatCart.splice(index, 1);
      } else {
        state.seatCart.push(seat);
      }
    },

    removeAllCart: (state) => {
      state.seatCart = [];
    },

    checkout: (state) => {
      state.seatCart.forEach((cartItem) => {
        const soGhe = cartItem.soGhe;
        state.seatData.forEach((row) => {
          const index = row.danhSachGhe.findIndex(
            (seat) => seat.soGhe === soGhe,
          );
          if (index !== -1) {
            row.danhSachGhe[index].daDat = true;
          }
        });
      });
      alert("Đặt vé thành công");
      state.seatCart = []; // ko thể gọi lại được removeAllCart => ko phải js
    },
  },
});

export const totalAmount = (state) => {
  return state.seat.seatCart.reduce((total, ticket) => total + ticket.gia, 0);
};

export const { toggleSeat, removeAllCart, checkout } = seatSlice.actions;
export default seatSlice.reducer;
