import { configureStore } from "@reduxjs/toolkit";
import loginReducer from "../features/singup/loginSlice";

const preloadedState = {
  login: {
    data: localStorage.getItem("data")
      ? JSON.parse(localStorage.getItem("data"))
      : null,
    accessToken: localStorage.getItem("accessToken"),
  },
};

const store = configureStore({
  reducer: {
    login: loginReducer,
  },
  preloadedState,
});

export default store;
