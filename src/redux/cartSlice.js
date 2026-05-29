import { createSlice } from "@reduxjs/toolkit";

const initialState = { carts: [] };

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { id, name, price, quantity, image } = action.payload;
      const existing = state.carts.find((p) => p.id === id);
      if (existing) {
        existing.quantity += quantity;
      } else {
        state.carts.push({ id, name, price, quantity, image });
      }
    },
    removeFromCart: (state, action) => {
      state.carts = state.carts.filter((p) => p.id !== action.payload);
    },
    clearCart: (state) => {
      state.carts = [];
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.carts.find((p) => p.id === id);
      if (item) item.quantity = quantity;
    },
  },
});

export const { addToCart, removeFromCart, clearCart, updateQuantity } = cartSlice.actions;
export default cartSlice.reducer;
