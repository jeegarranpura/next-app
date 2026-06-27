import { combineReducers } from "@reduxjs/toolkit";
// import postsReducer from "./postsSlice";
// slices
import authReducer from '../slices/authSlice';
import productReducer from '../slices/productSlice';



// apis 
import { authApi } from "@/queries/authApis";
import { productApi } from "@/queries/productApis";


export const rootReducer = combineReducers({
    // posts: postsReducer,
    auth: authReducer,
    product: productReducer,





    [authApi.reducerPath]: authApi.reducer,
    [productApi.reducerPath]: productApi.reducer
});

export const concateMiddleware = [
    authApi.middleware,
    productApi.middleware
]