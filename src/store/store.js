import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../../src/store/slices/authSlices";

const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});

export default store;