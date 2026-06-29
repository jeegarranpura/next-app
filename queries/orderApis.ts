import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

interface Order {
  productId: number;
  amount: number;
}

export const orderApi = createApi({
  reducerPath: "orderApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:8080/api/v1/order",
  }),
  endpoints: (builder) => ({
    createOrder: builder.mutation({
      query: (order: Order) => ({
        url: "/create",
        method: "POST",
        body: order,
      }),
    }),
    verifyOrder: builder.mutation({
      query: (payload: {
        orderId: string;
        paymentId: string;
        signature: string;
      }) => ({
        url: "/verify",
        method: "POST",
        body: payload,
      }),
    }),
  }),
});

export const { useCreateOrderMutation, useVerifyOrderMutation } = orderApi;
