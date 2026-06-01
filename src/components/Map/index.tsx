"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Map, useKakaoLoader } from "react-kakao-maps-sdk";
import MapControls from "./MapControls";
import RestaurantMarker from "./RestaurantMarker";
import Button from "../Button";
import IconButton from "../Button/IconButton";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import {
  appendRestaurants,
  setHasNextPage,
  setNextPageToken,
  setRestaurants,
} from "@/store/slices/restaurantSlice";

const DEFAULT_CENTER = { lat: 37.5665, lng: 126.978 };

interface RestaurantMarker {
  id: string;
  name: string;
  lat: number;
  lng: number;
}

export default function MapView() {
  // 상태관리
  const dispatch = useDispatch();
  const restaurants = useSelector((state: RootState) => state.restaurant.list);
  const hasNextPage = useSelector(
    (state: RootState) => state.restaurant.hasNextPage,
  );

  const [loading, error] = useKakaoLoader({
    appkey: process.env.NEXT_PUBLIC_KAKAO_MAP_API_KEY!,
    libraries: ["services"],
  });
  const [center, setCenter] = useState(DEFAULT_CENTER);
  const nextPageToken = useSelector(
    (state: RootState) => state.restaurant.nextPageToken,
  );

  // 이 지역 검색
  const searchNearbyRestaurants = async (lat: number, lng: number) => {
    try {
      const response = await fetch(`/api/places/nearby?lat=${lat}&lng=${lng}`);
      const data = await response.json();
      if (data.results) {
        dispatch(setRestaurants(data.results));
        dispatch(setHasNextPage(!!data.nextPageToken));
        dispatch(setNextPageToken(data.nextPageToken ?? null));
      }
    } catch (error) {}
  };

  // 더보기
  const onMoreSearch = async () => {
    if (!nextPageToken) return;
    try {
      const response = await fetch(
        `/api/places/nearby?lat=${center.lat}&lng=${center.lng}&pageToken=${nextPageToken}`,
      );
      const data = await response.json();
      if (data.results) {
        dispatch(appendRestaurants(data.results));
        dispatch(setHasNextPage(!!data.nextPageToken));
        dispatch(setNextPageToken(data.nextPageToken ?? null));
      }
    } catch (error) {}
  };

  // GPS로 현재 내 위치를 가져와 center 갱신 후 주변 검색
  const handleCurrentLocation = () => {
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const lat = coords.latitude;
        const lng = coords.longitude;
        setCenter({ lat, lng });
        searchNearbyRestaurants(lat, lng);
      },
      (error) => console.error("위치 권한 오류:", error),
    );
  };

  // 드래그가 끝난 시점 center 상태 저장
  const handleDragEnd = (map: kakao.maps.Map) => {
    setCenter({ lat: map.getCenter().getLat(), lng: map.getCenter().getLng() });
  };

  useEffect(() => {
    if (loading) return;
    handleCurrentLocation();
  }, [loading]);

  if (loading || error) return null;

  return (
    <div className="relative w-full h-full">
      <motion.div
        className="absolute z-50 bottom-26.5 right-4 flex justify-between items-end w-[calc(100%-32px)]"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
      >
        <MapControls
          onSearch={() => searchNearbyRestaurants(center.lat, center.lng)}
          onMoreSearch={onMoreSearch}
          onCurrentLocation={handleCurrentLocation}
          hasNextPage={hasNextPage}
        />
        <IconButton
          src="/img/list.svg"
          size={14}
          className="shadow-md h-9.5 w-9.5 rounded-md bg-white"
        />
      </motion.div>
      <Map
        center={center}
        onDragEnd={handleDragEnd}
        level={5}
        style={{ width: "100%", height: "100%" }}
      >
        {restaurants.map((restaurant) => (
          <RestaurantMarker
            key={restaurant.id}
            name={restaurant.name}
            lat={restaurant.lat}
            lng={restaurant.lng}
          />
        ))}
      </Map>
    </div>
  );
}
