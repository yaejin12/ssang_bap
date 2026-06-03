"use client";
import Button from "../Button";

interface MapControlsProps {
  onSearch: () => void;
  onCurrentLocation: () => void;
  onMoreSearch: () => void;
  hasNextPage: boolean;
  isLoading: boolean;
}

export default function MapControls({
  onSearch,
  onCurrentLocation,
  onMoreSearch,
  hasNextPage,
  isLoading,
}: MapControlsProps) {
  return (
    <div className="flex flex-col flex-1 justify-between items-start gap-1.5">
      <Button label="내 위치" variant="map" onClick={onCurrentLocation} />
      <div
        className={`grid transition-all duration-300 ease-out ${hasNextPage ? "grid-rows-[1fr]" : "grid-rows-[0fr] pointer-events-none"}`}
      >
        <div className="overflow-hidden">
          <Button
            label={isLoading ? "맛집 검색중" : "맛집 더보기"}
            variant="map"
            onClick={onMoreSearch}
            className={isLoading ? "cursor-not-allowed" : ""}
          >
            {isLoading && (
              <span className="inline-flex h-1.5 w-1.5 ml-0.75 rounded-full animate-blink-dot" />
            )}
          </Button>
        </div>
      </div>
      <Button label="이 지역에서 검색" variant="map" onClick={onSearch} />
    </div>
  );
}
