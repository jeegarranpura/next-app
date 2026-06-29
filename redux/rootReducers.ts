import { combineReducers } from "@reduxjs/toolkit";
// import postsReducer from "./postsSlice";
// slices
import authReducer from '../slices/authSlice';
import productReducer from '../slices/productSlice';



// apis 
import { authApi } from "@/queries/authApis";
import { productApi } from "@/queries/productApis";
import { orderApi } from "@/queries/orderApis";


export const rootReducer = combineReducers({
    // posts: postsReducer,
    auth: authReducer,
    product: productReducer,





    [authApi.reducerPath]: authApi.reducer,
    [productApi.reducerPath]: productApi.reducer,
    [orderApi.reducerPath]: orderApi.reducer
});

export const concateMiddleware = [
    authApi.middleware,
    productApi.middleware,
    orderApi.middleware
]