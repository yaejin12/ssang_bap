import { useState } from "react";
import { SearchResult } from "@/app/create-gathering/_types";

// API 연동 전 임시 목 데이터
const MOCK_RESULTS: SearchResult[] = [
  { placeId: "1", name: "맛있는 식당", address: "서울시 강남구 테헤란로 123", lat: 37.5038, lng: 127.0497 },
  { placeId: "2", name: "좋은 레스토랑", address: "서울시 서초구 반포동 456-78", lat: 37.5044, lng: 127.0048 },
  { placeId: "3", name: "우리 동네 밥집", address: "서울시 마포구 홍대입구역 2번 출구 앞 골목", lat: 37.5572, lng: 126.9238 },
  { placeId: "4", name: "분위기 좋은 카페", address: "서울시 용산구 이태원로 99", lat: 37.5340, lng: 126.9942 },
];

export function usePlaceSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);

  const handleQueryChange = (value: string) => {
    setQuery(value);
    // TODO: debounce + API 호출로 교체
    setResults(value ? MOCK_RESULTS : []);
  };

  const close = () => {
    setQuery("");
  };

  return { query, results, handleQueryChange, close };
}
