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
    <div className="absolute z-50 bottom-26.5 right-4 flex flex-col justify-between items-end gap-1.5">
      <Button
        label="내 위치"
        variant="elevated"
        size="sm"
        className="font-medium px-4 py-0"
        onClick={onCurrentLocation}
      />
      {hasNextPage && (
        <Button
          label="맛집 더보기"
          variant="elevated"
          size="sm"
          className="font-medium px-4 py-0"
          onClick={onMoreSearch}
        />
      )}
      <Button
        label="이 지역에서 검색"
        variant="elevated"
        size="sm"
        className="font-medium px-4 py-0"
        onClick={onSearch}
      />
    </div>
  );
}
