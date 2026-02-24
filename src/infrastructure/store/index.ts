import { configureStore } from "@reduxjs/toolkit";
import favs from "./features/favs";

export const store = configureStore({
  reducer: {
    favs,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
