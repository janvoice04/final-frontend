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

export const userApi = createApi({
  reducerPath: "userApi",
  baseQuery,
  tagTypes: ["User", "Complaint"],

  endpoints: (builder) => ({

addIssue: builder.mutation({
      query: (body) => ({
        url:"/addIssue",
        method:"POST",
        body,
      }),
      invalidatesTags: ["Complaint"],
    }),

getmyIssues: builder.query({
  query: (body) => ({
    url: `/getmyIssues/${body.userId}`
  }),
  providesTags: ["Complaint"],
}),

deleteIssue: builder.mutation({
  query: (body) => ({
    url: "/deleteIssue",
    method: "POST",
    body,
  }),
  invalidatesTags: ["Complaint"], 
}),

deleteAccount:builder.mutation({
  query:(body)=>({
    url:"/deleteAccount",
    method:"POST",
    body,
  }),
  invalidatesTags:["User"]
}),
supportIssue:
builder.mutation({

  query: (data) => ({

    url: "/supportIssue",

    method: "POST",

    body: data
  })
}),
getmyIssuesByStatus: builder.mutation({

  query: (data) => ({

    url: "/getmyIssuesByStatus",

    method: "POST",

    body: data,

  }),

}),
getProfile: builder.mutation({

  query: (body) => ({

    url: "/getProfile",

    method: "POST",

    body,

  }),

}),
editProfile: builder.mutation({

  query: (body) => ({

    url: "/editProfile",

    method: "POST",

    body,

  }),

  invalidatesTags: ["User"],

}),
  }),

})

export const {
  useAddIssueMutation,
  useGetmyIssuesQuery,
  useDeleteIssueMutation,
  useDeleteAccountMutation,
  useSupportIssueMutation,
  useLazyGetmyIssuesQuery,
  useGetmyIssuesByStatusMutation,
  useGetProfileMutation,
  useEditProfileMutation
  
}
  =userApi
