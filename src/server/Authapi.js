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

export const authApi = createApi({
  reducerPath: "api",
  baseQuery,
  tagTypes: ["User", "Complaint"],

  endpoints: (builder) => ({
  register: builder.mutation({
  query: (body) => ({
    url: "/register",
    method: "POST",
    body,
  }),
}),
  
    login: builder.mutation({
      query: (body) => ({
        url: "/login",
        method: "POST",
        body,
      }),
    }),
     verifyOtp: builder.mutation({
      query: (data) => ({
        url: "/verify-otp",
        method: "POST",
        body: data,
      }),
    }),
    resendOtp: builder.mutation({

      query: (userId) => ({

        url: "/resend-otp",

        method: "POST",

        body: { userId },

      }),

    }),
})

})
export const {
  useLoginMutation,
  useRegisterMutation,useVerifyOtpMutation,useResendOtpMutation}
  =authApi