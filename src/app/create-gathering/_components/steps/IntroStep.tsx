import Textarea from "@/components/Textarea";
import { useFormContext, useWatch } from "react-hook-form";
import { GatheringFormValues } from "../../_types";
import { formatSummaryDate } from "@/utils/date";

function IntroStep() {
  const { control, register } = useFormContext<GatheringFormValues>();
  const restaurant = useWatch({ control, name: "restaurant" });
  const date = useWatch({ control, name: "date" });
  const time = useWatch({ control, name: "time" });
  const headcount = useWatch({ control, name: "headcount" });

  return (
    <>
      {date && time && headcount && restaurant && (
        <div className="bg-border-subtle py-3 px-4 rounded-lg flex flex-col gap-0.5">
          <p className="text-[14px] font-bold text-text-tertiary">
            {restaurant?.name ?? ""}
          </p>

          <p className="text-[12px] text-text-quaternary">
            {formatSummaryDate(date, time)} · {headcount}명
          </p>
        </div>
      )}
      <Textarea
        className="mt-2"
        placeholder="모임을 소개해 주세요."
        {...register("intro", { required: true })}
      />
    </>
  );
}

export default IntroStep;
