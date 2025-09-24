import { configureStore } from "@reduxjs/toolkit";
import loginReducer from "../features/singup/loginSlice";

const store = configureStore({
  reducer: {
    login: loginReducer,
  },
});

export default store;
