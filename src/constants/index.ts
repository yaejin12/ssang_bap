import { StepHeaderContent } from "@/types";

// 모임 시간 (10:00)
export const TIME_OPTIONS = Array.from(
  { length: 15 },
  (_, i) => `${String(i + 9).padStart(2, "0")}:00`,
);
// 모임 인원 (1명)
export const PEOPLE_OPTIONS = Array.from({ length: 7 }, (_, i) => `${i + 2}`);

export const STEP_HEADERS: Record<number, StepHeaderContent> = {
  1: {
    title: "식사 날짜를 정해볼까요?",
    sub: "함께할 날짜·시간을 정해주세요",
  },
  2: {
    title: "몇명이서 드실건가요?",
    sub: "본인 포함 인원을 선택해주세요.",
  },
  3: {
    title: "어디서 만날까요?",
    sub: "장소를 입력해 주세요.",
  },
  4: {
    title: "모임 소개를 해주세요",
    sub: "간단히 모임 소개를 해보세요.",
  },
} as Record<number, StepHeaderContent>;
