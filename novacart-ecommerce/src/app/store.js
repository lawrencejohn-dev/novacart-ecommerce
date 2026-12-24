import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../features/cart/cartSlice.js";
import { productsApi } from "../features/products/productsApi.js";

function localCart() {
  try {
    const savedCart = localStorage.getItem('cart')
    const items = JSON.parse(savedCart || '[]')

    return Array.isArray(items) ? items : []
  } catch (error) {
    return []
  }
}

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    [productsApi.reducerPath]: productsApi.reducer,
  },
  
  preloadedState: {
    cart: {
      items: localCart(),
    },
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productsApi.middleware),
});

store.subscribe(() => {
  try {
    const items = store.getState().cart.items
    localStorage.setItem('cart', JSON.stringify(items))
  } catch (error) {
    console.warn('Could not save the cart')
  }
});