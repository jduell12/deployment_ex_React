import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://water-my-plants-api.onrender.com",
  }),
  tagTypes: ["Plant", "User"],
  endpoints: (builder) => ({
    register: builder.mutation({
      query: (body) => ({
        url: "/auth/register",
        method: "POST",
        body,
      }),
      providesTags: ["User"],
    }),
    login: builder.mutation({
      query: (body) => ({
        url: "/auth/login",
        method: "POST",
        body,
      }),
      providesTags: ["User"],
    }),
    getUserPlants: builder.query({
      query: (token) => ({
        url: "/api/plants",
        headers: {
          authorization: `Bearer ${token}`,
        },
      }),
      providesTags: ["Plant"],
    }),
    getPlantById: builder.query({
      query: ({ id, token }) => ({
        url: `/api/plants/${id}`,
        headers: {
          authorization: `Bearer ${token}`,
        },
      }),
      providesTags: ["Plant"],
    }),
    deletePlant: builder.mutation({
      query: ({ id, token }) => ({
        url: `/api/plants/${id}`,
        method: "DELETE",
        headers: {
          authorization: `Bearer ${token}`,
        },
      }),
      invalidatesTags: ["Plant"],
    }),
    editPlant: builder.mutation({
      query: ({ id, token, body }) => ({
        url: `/api/plants/${id}`,
        method: "PUT",
        headers: {
          authorization: `Bearer ${token}`,
        },
        body,
      }),
      invalidatesTags: ["Plant"],
    }),
    addPlant: builder.mutation({
      query: ({ token, body }) => ({
        url: `/api/plants/`,
        method: "POST",
        headers: {
          authorization: `Bearer ${token}`,
        },
        body,
      }),
      invalidatesTags: ["Plant"],
    }),
    getUser: builder.query({
      query: (token) => ({
        url: "/api/users",
        headers: {
          authorization: `Bearer ${token}`,
        },
      }),
      providesTags: ["User"],
    }),
  }),
});

export const {
  useRegisterMutation,
  useLoginMutation,
  useGetUserPlantsQuery,
  useGetPlantByIdQuery,
  useDeletePlantMutation,
  useEditPlantMutation,
  useAddPlantMutation,
  useGetUserQuery,
} = api;
