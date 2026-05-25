"use client";

import { Suspense, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import FilterChip from "@/components/FilterChips/FilterChip";
import SortModal from "@/components/Modal/SortModal";
import DateFilterModal from "@/components/Modal/DateFilterModal";
import useSearchParam from "@/hooks/useSearchParam";
import { DEFAULT_HOME_SORT, HOME_SORT_OPTIONS } from "../_constants/sort";

function parseDateParam(param: string | null): Date | undefined {
  if (!param) return undefined;
  const [y, m, d] = param.split("-").map(Number);
  if (!y || !m || !d) return undefined;
  return new Date(y, m - 1, d);
}

function toDateParamString(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatDateChipLabel(date: Date): string {
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${m}/${d}`;
}

// useSearchParams 사용으로 Suspense 경계 분리
function HomeFilterRowInner() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [isSortOpen, setIsSortOpen] = useState(false);
  const [isDateOpen, setIsDateOpen] = useState(false);

  const { value: sortValue, setValue: setSortValue } = useSearchParam(
    "sort",
    DEFAULT_HOME_SORT,
  );

  const selectedDate = parseDateParam(searchParams.get("date"));

  const handleDateSelect = (date: Date | undefined) => {
    const params = new URLSearchParams(searchParams.toString());
    if (date) {
      params.set("date", toDateParamString(date));
    } else {
      params.delete("date");
    }
    router.replace(`${pathname}?${params.toString()}`);
  };

  const selectedLabel =
    HOME_SORT_OPTIONS.find((o) => o.value === sortValue)?.label ??
    HOME_SORT_OPTIONS[0].label;

  const dateChipLabel = selectedDate
    ? formatDateChipLabel(selectedDate)
    : "날짜 · 시간";

  return (
    <>
      <ul className="flex gap-2 inner-padding my-3">
        <FilterChip
          label={selectedLabel}
          iconUrl="/img/arrow_down.svg"
          isActive
          onClick={() => setIsSortOpen(true)}
        />
        <FilterChip
          label={dateChipLabel}
          isActive={!!selectedDate}
          onClick={() => setIsDateOpen(true)}
        />
        <FilterChip
          label="인원"
          onClick={() => setIsDateOpen(true)}
        />
      </ul>
      <SortModal
        isOpen={isSortOpen}
        onClose={() => setIsSortOpen(false)}
        title="정렬"
        options={HOME_SORT_OPTIONS}
        selectedValue={sortValue}
        onSelect={setSortValue}
      />
      <DateFilterModal
        isOpen={isDateOpen}
        onClose={() => setIsDateOpen(false)}
        selectedDate={selectedDate}
        onDateSelect={handleDateSelect}
      />
    </>
  );
}

function HomeFilterRow() {
  return (
    <Suspense fallback={<div className="h-[50px]" />}>
      <HomeFilterRowInner />
    </Suspense>
  );
}

export default HomeFilterRow;
