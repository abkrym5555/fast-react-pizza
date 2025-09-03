import { createSlice } from "@reduxjs/toolkit";
import reducer from "../user/userSlice";

const initialState = {
  // cart: [],
  cart: [
    {
      pizzaId: 12,
      name: "fake pizza",
      quantity: 6,
      unitPrice: 3,
      totalPrice: 18,
    },
  ],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducer: {
    addItem(state, action) {
      state.cart.push(action.payload);
    },
    deleteItem(state, action) {
      state.cart = state.cart.filter((item) => item.pizzaId !== action.payload);
    },
    increaseItemQuantity(state, action) {
      const item = state.cart.find((item) => item.pizzaId === action.payload);
      item.quantity++;
      item.totalPrice = item.quantity * item.unitPrice;
    },
    decreaseItemQuantity(state, action) {
      const item = state.cart.find((item) => item.pizzaId === action.payload);
      item.quantity--;
      item.totalPrice = item.quantity * item.unitPrice;
    },
    clearCart(state) {
      state.cart = [];
    },
  },
});

export const {
  addItem,
  deleteItem,
  increaseItemQuantity,
  decreaseItemQuantity,
  clearCart,
} = cartSlice.actions;

export default createSlice.reducer;
