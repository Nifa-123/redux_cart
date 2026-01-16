import { configureStore } from "@reduxjs/toolkit";
import ProductSlice from "./Slices/ProductSlice";
import WishlistSlice from "./Slices/WishlistSlice";
import CartSlice from "./Slices/CartSlice";
const store = configureStore({
  reducer: {
    productReducer: ProductSlice,
    WishlistReducer: WishlistSlice,
    CartReducer: CartSlice,
  },
});

export default store;
