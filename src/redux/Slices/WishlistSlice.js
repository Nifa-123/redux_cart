import { createSlice } from "@reduxjs/toolkit";

const Wishlistslice=createSlice({
name:'wishlist',
initialState:{
    wishlistArray:[]
},
reducers:{
    addtowishlist:(state,argFromComp)=>{
     state.wishlistArray.push(argFromComp.payload)   
    }
}
})
export const {addtowishlist}=Wishlistslice.actions
export default Wishlistslice.reducer