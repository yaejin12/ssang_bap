"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { Map, useKakaoLoader } from "react-kakao-maps-sdk";
import MapControls from "./MapControls";
import RestaurantMarker from "./RestaurantMarker";
import useSearchParam from "@/hooks/useSearchParam";
import IconButton from "../Button/IconButton";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { useNearbyRestaurants } from "@/hooks/useNearbyRestaurants";

export default function MapView() {
  const restaurants = useSelector((state: RootState) => state.restaurant.list);
  const { value, pushValue } = useSearchParam("type", "");
  const isListView = value === "list";

  const [loading, error] = useKakaoLoader({
    appkey: process.env.NEXT_PUBLIC_KAKAO_MAP_API_KEY!,
    libraries: ["services"],
  });

  const {
    center,
    setCenter,
    searchNearby,
    onSearchMore,
    handleCurrentLocation,
    canLoadMore,
    isLoading,
  } = useNearbyRestaurants();

  const onListView = () => pushValue("list");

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
        animate={{ y: isListView ? -20 : 0, opacity: isListView ? 0 : 1 }}
        transition={{
          duration: 0.3,
          ease: "easeOut",
          delay: isListView ? 0 : 0.1,
        }}
      >
        <MapControls
          onSearch={() => searchNearby(center.lat, center.lng)}
          onMoreSearch={onSearchMore}
          onCurrentLocation={handleCurrentLocation}
          hasNextPage={canLoadMore}
          isLoading={isLoading}
        />
        <IconButton
          src="/img/list.svg"
          size={14}
          className="shadow-md h-9.5 w-9.5 rounded-md bg-white"
          onClick={onListView}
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
