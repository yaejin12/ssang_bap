"use client";

import { Map, useKakaoLoader } from "react-kakao-maps-sdk";
import MapControls from "./MapControls";

export default function MapView() {
  const KAKAO_API_KEY = process.env.NEXT_PUBLIC_KAKAO_MAP_API_KEY;
  const [loading, error] = useKakaoLoader({
    appkey: `${KAKAO_API_KEY}`,
    libraries: ["services"],
  });

  if (loading || error) return null;

  return (
    <div className="relative w-full h-full">
      <Map
        center={{ lat: 37.5665, lng: 126.978 }}
        level={3}
        style={{ width: "100%", height: "100%" }}
      />
      <MapControls onSearch={() => {}} />
    </div>
  );
}
