"use client";

import { MapMarker } from "react-kakao-maps-sdk";

interface RestaurantMarkerProps {
  name: string;
  lat: number;
  lng: number;
}

export default function RestaurantMarker({
  name,
  lat,
  lng,
}: RestaurantMarkerProps) {
  return (
    <MapMarker
      position={{ lat, lng }}
      title={name}
      image={{
        src: "/img/location_markup.svg",
        size: { width: 35, height: 35 },
      }}
    />
  );
}
