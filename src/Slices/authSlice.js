import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  token: window.localStorage.getItem('token') || null,
  userId: window.localStorage.getItem('userId') || null,
  role: window.localStorage.getItem('role') || null,
  username: window.localStorage.getItem('username') || null
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setToken: (state, action) => {
      state.token = action.payload.token;
      state.userId = action.payload.userId;
      state.role = action.payload.role;
      state.username = action.payload.username;
      window.localStorage.setItem('token', action.payload.token);
      window.localStorage.setItem('userId', action.payload.userId);
      window.localStorage.setItem('role', action.payload.role);
      window.localStorage.setItem('username', action.payload.username);
    },
    logout: (state) => {
      state.token = null;
      state.userId = null;
      state.role = null;
      state.username = null;
      window.localStorage.removeItem('token');
      window.localStorage.removeItem('userId');
      window.localStorage.removeItem('role');
      window.localStorage.removeItem('username');
    }
  }
});

export const { setToken, logout } = authSlice.actions;
export default authSlice.reducer;