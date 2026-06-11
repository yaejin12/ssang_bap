"use client";

import { DayPicker as ReactDayPicker } from "react-day-picker";
import { ko } from "react-day-picker/locale";
import { MonthCaption } from "./MonthCaption";

export interface DayPickerProps {
  selected: Date | undefined;
  onSelect: (date: Date | undefined) => void;
}

export default function DayPicker({ selected, onSelect }: DayPickerProps) {
  const today = new Date();

  return (
    <div className="bg-white">
      <ReactDayPicker
        mode="single"
        selected={selected}
        onSelect={onSelect}
        locale={ko}
        disabled={{ before: today }}
        startMonth={today}
        formatters={{
          formatCaption: (date) => {
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, "0");
            return `${year}.${month}`;
          },
        }}
        components={{ MonthCaption }}
        classNames={{
          // root: "px-4",
          months: "",
          month: "w-full",
          month_caption: "flex items-center justify-between h-8 mb-2",
          nav: "hidden",
          chevron: "fill-current w-4 h-4",
          weekdays: "flex w-full",
          month_grid: "w-full",
          weekday:
            "flex-1 h-8 flex-center text-[11px] text-text-quaternary font-medium",
          weeks: "mt-1",
          week: "flex w-full",
          day: "flex-1 h-10.25 flex-center",
          day_button:
            "w-9 h-9 flex-center rounded-full text-xs font-normal font-roboto text-text-primary hover:bg-primary-subtle transition-colors",
          selected:
            "[&>button]:bg-primary [&>button]:!text-white [&>button]:font-semibold",
          today: "[&>button]:text-primary [&>button]:font-bold",
          outside: "[&>button]:text-text-quaternary [&>button]:opacity-40",
          disabled: "[&>button]:opacity-30 [&>button]:cursor-not-allowed",
          focused: "",
        }}
      />
    </div>
  );
}
