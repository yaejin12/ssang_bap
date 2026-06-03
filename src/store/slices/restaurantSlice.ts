import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export const MAX_MORE_COUNT = 3;

export interface LatLng {
  lat: number;
  lng: number;
}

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
  moreCount: number;
  center: LatLng | null; //현재 지도 중심 좌표
}

const initialState: RestaurantState = {
  list: [],
  hasNextPage: false,
  nextPageToken: null,
  moreCount: 0,
  center: null,
};

const restaurantSlice = createSlice({
  name: "restaurant",
  initialState,
  reducers: {
    setRestaurants(state, action: PayloadAction<Restaurant[]>) {
      state.list = action.payload;
      state.moreCount = 0;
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
    incrementMoreCount(state) {
      state.moreCount += 1;
    },
    setCenter(state, action: PayloadAction<LatLng>) {
      state.center = action.payload;
    },
  },
});

export const {
  setRestaurants,
  appendRestaurants,
  setHasNextPage,
  setNextPageToken,
  incrementMoreCount,
  setCenter,
} = restaurantSlice.actions;
export default restaurantSlice.reducer;
