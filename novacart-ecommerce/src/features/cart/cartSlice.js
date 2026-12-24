import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
}

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart(state, action) {
            const existingItem = state.items.find(
                (item) => item.id === action.payload.id
            )

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                state.items.push({
                    ...action.payload, 
                    quantity: 1,
                })
            }
        },

        removeFromCart(state, action) {
            state.items = state.items.filter(
                (item) => item.id !== action.payload.id
            )
        },

        decreaseQuantity(state, action) {
            const item = state.items.find((item) => item.id === action.payload.id)

            if (!item) return;
            
            if (item.quantity > 1) {
                item.quantity -= 1;
            } else {
                state.items = state.items.filter(
                    (cartItem) => cartItem.id !== action.payload.id
                )
            }
        },

        increaseQuantity(state, action) {
            const item = state.items.find((item) => item.id === action.payload.id)

            if (item && item.quantity < item.stock) {
                item.quantity += 1;
            }
        }

    },
})

export const { addToCart, removeFromCart, decreaseQuantity, increaseQuantity } = cartSlice.actions;

export default cartSlice.reducer;