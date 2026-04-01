// store/cartSlice.js
import { createSlice } from '@reduxjs/toolkit'
const cartSlice = createSlice({
name: 'cart', // Prefix untuk action types
initialState: {
items: [],
total: 0,
itemCount: 0,
},
reducers: {
// Immer.js: boleh 'mutate' state langsung!
addItem: (state, action) => {
const existingItem = state.items.find(
item => item.id === action.payload.id
)
if (existingItem) {
existingItem.quantity += 1
} else {
state.items.push({ ...action.payload, quantity: 1 })
}
state.total += action.payload.price
state.itemCount += 1
},
removeItem: (state, action) => {
const item = state.items.find(i => i.id === action.payload)
if (item) {
state.total -= item.price * item.quantity
state.itemCount -= item.quantity
state.items = state.items.filter(i => i.id !== action.payload)
}
},
updateQuantity: (state, action) => {
const { id, quantity } = action.payload
const item = state.items.find(i => i.id === id)
if (item) {
const diff = quantity - item.quantity
item.quantity = quantity
state.total += diff * item.price
state.itemCount += diff
}
},
clearCart: (state) => {
state.items = []
state.total = 0
state.itemCount = 0
},
},
})

// Export actions (auto-generated action creators)
export const { addItem, removeItem, updateQuantity, clearCart } =
cartSlice.actions
// Export reducer
export default cartSlice.reducer