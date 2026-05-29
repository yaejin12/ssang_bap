"use client";

import { useEffect, useRef, useState } from "react";
import { Map, useKakaoLoader } from "react-kakao-maps-sdk";
import MapControls from "./MapControls";
import RestaurantMarker from "./RestaurantMarker";

const DEFAULT_CENTER = { lat: 37.5665, lng: 126.978 };

interface RestaurantMarker {
  id: string;
  name: string;
  lat: number;
  lng: number;
}

export default function MapView() {
  const [loading, error] = useKakaoLoader({
    appkey: process.env.NEXT_PUBLIC_KAKAO_MAP_API_KEY!,
    libraries: ["services"],
  });
  const [center, setCenter] = useState(DEFAULT_CENTER);
  const [restaurants, setRestaurants] = useState<RestaurantMarker[]>([]);
  const [hasNextPage, setHasNextPage] = useState(false); // 더보기 버튼 노출 여부

  const paginationRef = useRef<kakao.maps.Pagination | null>(null); // nextPage() 호출용
  const isAppendingRef = useRef(false); // 더보기 여부 — 콜백이 재사용되므로 append/replace 구분

  // categorySearch 콜백 — 새 검색/더보기 모두 재사용
  const handleSearchResult = (
    result: kakao.maps.services.PlacesSearchResult,
    status: kakao.maps.services.Status,
    pagination: kakao.maps.Pagination,
  ) => {
    if (status !== kakao.maps.services.Status.OK) return;

    paginationRef.current = pagination;
    setHasNextPage(pagination.hasNextPage);

    const mapped = result.map((place) => ({
      id: place.id,
      name: place.place_name,
      lat: Number(place.y),
      lng: Number(place.x),
    }));

    if (isAppendingRef.current) {
      isAppendingRef.current = false;
      setRestaurants((prev) => [...prev, ...mapped]);
    } else {
      setRestaurants(mapped);
    }
  };

  // 마운트, 버튼 클릭, 위치 이동 모두 이걸 호출
  const searchNearbyRestaurants = (lat: number, lng: number) => {
    isAppendingRef.current = false;
    const places = new kakao.maps.services.Places();
    places.categorySearch("FD6", handleSearchResult, {
      location: new kakao.maps.LatLng(lat, lng),
      radius: 500,
    });
  };

  // 다음 페이지 로드
  const onMoreSearch = () => {
    if (!paginationRef.current?.hasNextPage) return;
    isAppendingRef.current = true;
    paginationRef.current.nextPage();
  };

  // GPS로 현재 위치를 가져와 center 갱신 후 주변 검색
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
      <MapControls
        onSearch={() => searchNearbyRestaurants(center.lat, center.lng)}
        onMoreSearch={onMoreSearch}
        onCurrentLocation={handleCurrentLocation}
        hasNextPage={hasNextPage}
      />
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
