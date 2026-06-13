"use client";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import {
  appendRestaurants,
  incrementMoreCount,
  MAX_MORE_COUNT,
  setCenter,
  setHasNextPage,
  setNextPageToken,
  setRestaurants,
} from "@/store/slices/restaurantSlice";

const DEFAULT_CENTER = { lat: 37.5665, lng: 126.978 };

export function useNearbyRestaurants() {
  // 상태관리 ====
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const reduxCenter = useSelector(
    (state: RootState) => state.restaurant.center,
  );
  const nextPageToken = useSelector(
    (state: RootState) => state.restaurant.nextPageToken,
  );
  const hasNextPage = useSelector(
    (state: RootState) => state.restaurant.hasNextPage,
  );
  const moreCount = useSelector(
    (state: RootState) => state.restaurant.moreCount,
  );
  const canLoadMore = hasNextPage && moreCount < MAX_MORE_COUNT;

  const center = reduxCenter ?? DEFAULT_CENTER;
  // api ====
  const searchNearby = async (lat: number, lng: number) => {
    if (isLoading) return;
    setIsLoading(true);
    try {
      const response = await fetch(`/api/places/nearby?lat=${lat}&lng=${lng}`);
      const data = await response.json();
      if (data.results) {
        dispatch(setRestaurants(data.results));
        dispatch(setHasNextPage(!!data.nextPageToken));
        dispatch(setNextPageToken(data.nextPageToken ?? null));
      }
    } catch {
    } finally {
      setIsLoading(false);
    }
  };

  const onSearchMore = async () => {
    if (!nextPageToken || isLoading) return;
    setIsLoading(true);
    try {
      const response = await fetch(
        `/api/places/nearby?lat=${center.lat}&lng=${center.lng}&pageToken=${nextPageToken}`,
      );
      const data = await response.json();
      if (data.results) {
        dispatch(appendRestaurants(data.results));
        dispatch(incrementMoreCount());
        dispatch(setHasNextPage(!!data.nextPageToken));
        dispatch(setNextPageToken(data.nextPageToken ?? null));
      }
    } catch {
    } finally {
      setIsLoading(false);
    }
  };
  // 함수 ====
  const handleCurrentLocation = () => {
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const lat = coords.latitude;
        const lng = coords.longitude;
        dispatch(setCenter({ lat, lng }));
        searchNearby(lat, lng);
      },
      (error) =>
        console.error("위치 권한 오류:", error.code, error.message),
    );
  };

  return {
    center,
    setCenter: (latLng: { lat: number; lng: number }) =>
      dispatch(setCenter(latLng)),
    searchNearby,
    onSearchMore,
    handleCurrentLocation,
    hasNextPage,
    canLoadMore,
    isLoading,
  };
}
