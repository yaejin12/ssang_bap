"use client";

import { useDayPicker } from "react-day-picker";
import type { DayPickerLocale, MonthCaptionProps } from "react-day-picker";

function CaptionText({ text }: { text: string }) {
  return (
    <span className="text-center text-sm font-medium text-text-primary pl-1">
      {text.split(/(\d+)/).map((part, i) =>
        /^\d+$/.test(part) ? (
          <span key={i} className="font-roboto">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </span>
  );
}

export function MonthCaption({ calendarMonth, className }: MonthCaptionProps) {
  const {
    goToMonth,
    nextMonth,
    previousMonth,
    formatters,
    labels,
    dayPickerProps,
  } = useDayPicker();

  const caption = formatters.formatCaption(calendarMonth.date, {
    locale: dayPickerProps.locale as DayPickerLocale | undefined,
  });

  return (
    <div className={className}>
      <CaptionText text={caption} />
      <div className="flex">
        <button
          type="button"
          disabled={!previousMonth}
          aria-label={labels.labelPrevious(previousMonth)}
          onClick={() => previousMonth && goToMonth(previousMonth)}
          className="w-8 h-8 flex-center text-text-quaternary hover:text-text-primary transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <svg
            className="fill-current w-4 h-4"
            width="24"
            height="24"
            viewBox="0 0 24 24"
          >
            <polygon points="16 18.112 9.81111111 12 16 5.87733333 14.0888889 4 6 12 14.0888889 20" />
          </svg>
        </button>
        <button
          type="button"
          disabled={!nextMonth}
          aria-label={labels.labelNext(nextMonth)}
          onClick={() => nextMonth && goToMonth(nextMonth)}
          className="w-8 h-8 flex-center text-text-quaternary hover:text-text-primary transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <svg
            className="fill-current w-4 h-4"
            width="24"
            height="24"
            viewBox="0 0 24 24"
          >
            <polygon points="8 18.112 14.18888889 12 8 5.87733333 9.91111111 4 18 12 9.91111111 20" />
          </svg>
        </button>
      </div>
    </div>
  );
}
