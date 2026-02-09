import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../features/products/productSlice";
import counterReducer from "../features/counter/counterSlice"
import cartReducer from "../features/cart/cartSlice"

export const store = configureStore({
    reducer : {
        counter : counterReducer,
        products: productReducer,
        cart : cartReducer,
    }
})