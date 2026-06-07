// 모임 시간 (10:00)
export const TIME_OPTIONS = Array.from(
  { length: 15 },
  (_, i) => `${String(i + 9).padStart(2, "0")}:00`,
);
// 모임 인원 (1명)
export const PEOPLE_OPTIONS = Array.from({ length: 8 }, (_, i) => `${i + 1}명`);
