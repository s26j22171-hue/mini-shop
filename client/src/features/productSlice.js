import { createSlice } from "@reduxjs/toolkit";
import products from '../assets/productsData'

const initialState = {
  items: products
};

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    addProduct(state,action){
         state.items.push(action.payload)
    },
    deleteProduct(state,action){
       
        state.items= state.items.filter(item => item.id !== action.payload)
    },
    updateProduct(state, action){

      const index = state.items.findIndex(item => item.id === action.payload.id);

      if (index !== -1) {
        state.items[index] = action.payload;
      }
    }
  }
});

export default productSlice.reducer;
export const {addProduct,deleteProduct,updateProduct} = productSlice.actions
