import DayPicker from "@/components/DayPicker";
import OptionChip from "@/components/OptionChip";
import { TIME_OPTIONS } from "@/constants";
import { useEffect } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import { GatheringFormValues } from "../../_types";

function isToday(date: Date) {
  const now = new Date();
  return (
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate()
  );
}

function isPastTimeOption(date: Date, option: string) {
  if (!isToday(date)) return false;
  // 배열 구조분해
  const [hour, minute] = option.split(":").map(Number);
  const optionDate = new Date(date);
  optionDate.setHours(hour, minute, 0, 0);

  return optionDate < new Date();
}

function DateStep() {
  const { control, setValue, register } = useFormContext<GatheringFormValues>();
  const date = useWatch({ control, name: "date" });
  const time = useWatch({ control, name: "time" });

  // OptionChip 이 전부 비활성화 되어있는지 확인
  const allTimesDisabled = date
    ? TIME_OPTIONS.every((option) => isPastTimeOption(date, option))
    : false;

  useEffect(() => {
    if (date && time && isPastTimeOption(date, time)) {
      setValue("time", "", { shouldValidate: true });
    }
  }, [date, time, setValue]);

  return (
    <>
      <DayPicker
        selected={date}
        onSelect={(date) => setValue("date", date, { shouldValidate: true })}
      />
      <div className="w-full pt-6">
        <p className="text-[12px] font-bold mb-2">시간</p>
        <ul
          role="radiogroup"
          className="flex gap-1 mt-2 overflow-x-auto scrollbar-hide"
        >
          {TIME_OPTIONS.map((option) => (
            <OptionChip
              key={option}
              {...register("time", { required: true })}
              value={option}
              label={option}
              shape="square"
              className="font-roboto"
              disabled={date ? isPastTimeOption(date, option) : false}
            />
          ))}
        </ul>
        {allTimesDisabled && (
          <p className="mt-1 text-[12px] text-error">
            오늘 선택 가능한 시간이 모두 지났습니다.
          </p>
        )}
      </div>
    </>
  );
}

export default DateStep;
