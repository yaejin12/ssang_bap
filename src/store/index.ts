import { configureStore } from "@reduxjs/toolkit";
import restaurantReducer from "./slices/restaurantSlice";
import gatheringReducer from "./slices/gatheringSlice";
export const store = configureStore({
  reducer: {
    restaurant: restaurantReducer,
    gathering: gatheringReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
