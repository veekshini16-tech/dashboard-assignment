import { configureStore } from "@reduxjs/toolkit";
import dashboardReducer from "../redux/dashboardSlice";

export const store = configureStore({
  reducer: {
    dashboard: dashboardReducer,
  },
});