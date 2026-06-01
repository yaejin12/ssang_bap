import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface Restaurant {
  id: string;
  place_id: string;
  name: string;
  lat: number;
  lng: number;
  address: string;
  rating: number | null;
  user_ratings_total: number | null;
  photo_url: string | null;
}

interface RestaurantState {
  list: Restaurant[];
  hasNextPage: boolean;
  nextPageToken: string | null;
}

const initialState: RestaurantState = {
  list: [],
  hasNextPage: false,
  nextPageToken: null,
};

const restaurantSlice = createSlice({
  name: "restaurant",
  initialState,
  reducers: {
    setRestaurants(state, action: PayloadAction<Restaurant[]>) {
      state.list = action.payload;
    },
    appendRestaurants(state, action: PayloadAction<Restaurant[]>) {
      state.list.push(...action.payload);
    },
    setHasNextPage(state, action: PayloadAction<boolean>) {
      state.hasNextPage = action.payload;
    },
    setNextPageToken(state, action: PayloadAction<string | null>) {
      state.nextPageToken = action.payload;
    },
  },
});

export const { setRestaurants, appendRestaurants, setHasNextPage, setNextPageToken } =
  restaurantSlice.actions;
export default restaurantSlice.reducer;
