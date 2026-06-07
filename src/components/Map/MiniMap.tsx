"use client";

import { Map, useKakaoLoader } from "react-kakao-maps-sdk";
import RestaurantMarker from "./RestaurantMarker";

interface MiniMapProps {
  lat: number;
  lng: number;
  name: string;
}

export default function MiniMap({ lat, lng, name }: MiniMapProps) {
  const [loading] = useKakaoLoader({
    appkey: process.env.NEXT_PUBLIC_KAKAO_MAP_API_KEY!,
  });

  if (loading) return <div className="h-26.5 bg-border-subtle" />;

  return (
    <Map
      center={{ lat, lng }}
      level={3}
      style={{ width: "100%", height: "106px" }}
    >
      <RestaurantMarker lat={lat} lng={lng} name={name} />
    </Map>
  );
}
