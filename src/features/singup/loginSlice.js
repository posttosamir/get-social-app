import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  data: null,
  accessToken: null,
};

const loginSlice = createSlice({
  name: "login",
  initialState,
  reducers: {
    login: (state, action) => {
      state.data = action.payload.data;
      state.accessToken = action.payload.accessToken;
      localStorage.setItem("accessToken", action.payload.accessToken);
      localStorage.setItem("data", JSON.stringify(action.payload.data));
    },

    logout: (state) => {
      // localStorage.removeItem("accessToken");
      // localStorage.removeItem("data");
      // return initialState;

      localStorage.clear(); // clears all keys related to auth
      state.data = null;
      state.accessToken = null;
    },

    userFromStorage: (state) => {
      const user = localStorage.getItem("data");
      const token = localStorage.getItem("accessToken");
      if (token && user) {
        state.accessToken = token;
        state.data = JSON.parse(user);
      }
    },
  },
});

export const { login, logout, userFromStorage } = loginSlice.actions;
export default loginSlice.reducer;
