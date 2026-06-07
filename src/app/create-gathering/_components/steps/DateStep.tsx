import DayPicker from "@/components/DayPicker";
import OptionChip from "@/components/OptionChip";
import { TIME_OPTIONS } from "@/constants";
import { useFormContext, useWatch } from "react-hook-form";
import { GatheringFormValues } from "../../_types";

function DateStep() {
  const { control, setValue, register } = useFormContext<GatheringFormValues>();
  const date = useWatch({ control, name: "date" });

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
            />
          ))}
        </ul>
      </div>
    </>
  );
}

export default DateStep;
