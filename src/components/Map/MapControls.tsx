"use client";
import Button from "../Button";

interface MapControlsProps {
  onSearch: () => void;
  onCurrentLocation: () => void;
  onMoreSearch: () => void;
  hasNextPage: boolean;
}

export default function MapControls({
  onSearch,
  onCurrentLocation,
  onMoreSearch,
  hasNextPage,
}: MapControlsProps) {
  return (
    <div className="flex flex-col flex-1 justify-between items-start gap-1.5">
      <Button label="내 위치" variant="map" onClick={onCurrentLocation} />
      {hasNextPage && (
        <Button label="맛집 더보기" variant="map" onClick={onMoreSearch} />
      )}
      <Button label="이 지역에서 검색" variant="map" onClick={onSearch} />
    </div>
  );
}
