import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartItems: [],
  totalAmount: 0,
};

const calculateTotal = (items) => {
  let total = 0;

  // Find related products
  const soupItem = items.find((item) => item.name === "Soup");

  items.forEach((item) => {

    // =========================
    // 1. BUY 1 GET 1 FREE
    // =========================
    if (item.offer === "BUY1GET1") {

      const freeItems = Math.floor(item.quantity / 2);

      const payableQuantity =
        item.quantity - freeItems;

      total += payableQuantity * item.price;
    }

    // =========================
    // 2. HALF PRICE BREAD
    // Buy Soup -> Bread 50% OFF
    // =========================
    else if (
      item.offer === "HALF_PRICE_WITH_SOUP"
    ) {

      if (soupItem) {

        // One bread gets half price
        const discountedBread =
          Math.min(soupItem.quantity, item.quantity);

        const fullPriceBread =
          item.quantity - discountedBread;

        total +=
          discountedBread * (item.price / 2) +
          fullPriceBread * item.price;

      } else {

        total += item.quantity * item.price;
      }
    }

    // =========================
    // 3. THIRD OFF BUTTER
    // =========================
    else if (item.offer === "THIRD_OFF") {

      const discountedPrice =
        item.price - item.price / 3;

      total += discountedPrice * item.quantity;
    }

    // =========================
    // NORMAL PRODUCTS
    // =========================
    else {

      total += item.quantity * item.price;
    }
  });

  return total;
};

const cartSlice = createSlice({
  name: "cart",
  initialState,

  reducers: {
    addToCart: (state, action) => {

      const item = action.payload;

      const existingItem = state.cartItems.find(
        (p) => p.id === item.id
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.cartItems.push({
          ...item,
          quantity: 1,
        });
      }

      state.totalAmount =
        calculateTotal(state.cartItems);
    },

    increaseQuantity: (state, action) => {

      const item = state.cartItems.find(
        (p) => p.id === action.payload
      );

      if (item) {
        item.quantity += 1;
      }

      state.totalAmount =
        calculateTotal(state.cartItems);
    },

    decreaseQuantity: (state, action) => {

      const item = state.cartItems.find(
        (p) => p.id === action.payload
      );

      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }

      state.totalAmount =
        calculateTotal(state.cartItems);
    },
  },
});

export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
} = cartSlice.actions;

export default cartSlice.reducer;