import { createSlice } from '@reduxjs/toolkit';
import { productApi } from '@/queries/productApis';
import { Product } from '@/types/producst';
const productSlice = createSlice({
    initialState: {
        loading: false,
        error: null,
        products: [],
        selectedProduct: {} as Product,
    },
    name: 'product',
    reducers: {
      setSelectedProduct: (state, action) => {
        console.log('action', action);
        state.selectedProduct = action.payload;
      }
    },
    extraReducers: (builder) => {
        builder.addMatcher(productApi.endpoints.getProducts.matchFulfilled, (state, action) => {
            state.products = action.payload.products;
        })       
    }
})


export const { setSelectedProduct} = productSlice.actions
export default productSlice.reducer;
