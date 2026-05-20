import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl: "https://final-backend-ava6.onrender.com",

  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth.token;
   
    if (token) {
      headers.set("authorization", `Bearer ${token}`);
    }

    return headers;
  },
});

export const adminApi = createApi({
  reducerPath: "adminApi",
  baseQuery,
  tagTypes: ["User", "Complaint"],

  endpoints: (builder) => ({
    getComplaints: builder.query({
      query: () => "/getAllIssues",
      providesTags: ["Complaint"],
    }),
    getUsers: builder.query({
      query: () => "/getAllUsers",
      providesTags: ["User"],
    }),
    updateIssue: builder.mutation({
  query: (body) => ({
    url: "/updateIssue",
    method: "POST",
    body,
  }),
  invalidatesTags: ["Complaint"], 
}),

deleteIssue: builder.mutation({
  query: (body) => ({
    url: "/deleteIssue",
    method: "POST",
    body,
  }),
  invalidatesTags: ["Complaint"], 
}),

  }),

})

export const {
  useGetComplaintsQuery,
  useGetUsersQuery,
  useLazyGetComplaintsQuery,
  useLazyGetUsersQuery,
  useUpdateIssueMutation,
  useDeleteIssueMutation
  
}
  =adminApi