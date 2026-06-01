import { SortOption } from "@/types/sort";

export const Around_SORT_OPTIONS: SortOption[] = [
  { label: "거리순", value: "distance" },
  { label: "인기순", value: "rating" },
  { label: "리뷰순", value: "reviews" },
];

export const DEFAULT_AROUND_SORT = Around_SORT_OPTIONS[0].value;
