import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const productsApi = createApi({
  reducerPath: "productsApi",

  baseQuery: fetchBaseQuery({ 
    baseUrl: "https://dummyjson.com/", 
}),

    endpoints: (builder) => ({ 
        getAllProducts: builder.query({ 
            query: () => "products?limit=0", 
        }), 

        getProductById: builder.query({
            query: (id) => `products/${id}`,
        }),
    }),
});

export const { useGetAllProductsQuery, useGetProductByIdQuery } = productsApi;