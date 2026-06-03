"use client";
import { Suspense, useState } from "react";
import FilterChip from "@/components/FilterChips/FilterChip";
import { Around_SORT_OPTIONS, DEFAULT_AROUND_SORT } from "../_constants/sort";
import useSearchParam from "@/hooks/useSearchParam";
import SortModal from "@/components/Modal/SortModal";

function AroundFilterRowInner() {
  const [isSortOpen, setIsSortOpen] = useState(false);

  const { value: sortValue, setValue: setSortValue } = useSearchParam(
    "sort",
    DEFAULT_AROUND_SORT,
  );

  const selectedLabel =
    Around_SORT_OPTIONS.find((o) => o.value === sortValue)?.label ??
    Around_SORT_OPTIONS[0].label;

  return (
    <>
      <ul className="flex gap-2 inner-padding my-3">
        <FilterChip
          label={selectedLabel}
          iconUrl="/img/arrow_down.svg"
          isActive
          onClick={() => setIsSortOpen(true)}
        />
      </ul>
      <SortModal
        isOpen={isSortOpen}
        onClose={() => setIsSortOpen(false)}
        title="정렬"
        options={Around_SORT_OPTIONS}
        selectedValue={sortValue}
        onSelect={setSortValue}
      />
    </>
  );
}

function AroundFilterRow() {
  return (
    <Suspense fallback={<div className="h-12.5" />}>
      <AroundFilterRowInner />
    </Suspense>
  );
}

export default AroundFilterRow;
