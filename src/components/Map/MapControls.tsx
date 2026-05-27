"use client";
import Button from "../Button";

interface MapControlsProps {
  onSearch: () => void;
}

export default function MapControls({ onSearch }: MapControlsProps) {
  return (
    <div className="absolute bottom-26.5 right-4 flex flex-col justify-end items-end gap-2">
      <Button
        rightIcon="/img/current_location.svg"
        variant="elevated"
        className="px-4 py-3 rounded-full h-auto w-fit"
      />
      <Button
        label="이 지역에서 검색"
        variant="elevated"
        className="font-medium px-4 py-3 rounded-full h-auto w-fit"
        onClick={onSearch}
      />
    </div>
  );
}
