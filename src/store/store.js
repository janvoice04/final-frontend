import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "../server/Authapi";
import { adminApi } from "../server/adminApi";
import { userApi } from "../server/userApi";
import authReducer from "../Slices/authSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [userApi.reducerPath]: userApi.reducer,
    [authApi.reducerPath]: authApi.reducer,
    [adminApi.reducerPath]:adminApi.reducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(userApi.middleware, authApi.middleware, adminApi.middleware)
});