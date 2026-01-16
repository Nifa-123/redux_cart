import { createSlice } from "@reduxjs/toolkit";

const CartSlice=createSlice({
    name:'CartSlice',
    initialState:{
        CartArray:[]
    },
    reducers:{
        addtocart:(state,argFromComp)=>{
            state.CartArray.push(argFromComp.payload)
        }
    }

})
export const {addtocart}=CartSlice.actions
export default CartSlice.reducer