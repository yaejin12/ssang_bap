import { PEOPLE_OPTIONS } from "@/constants";
import OptionChip from "@/components/OptionChip";
import { GatheringFormValues } from "../../_types";
import { useFormContext } from "react-hook-form";

type Props = {};

function HeadcountStep({}: Props) {
  const { control, setValue, register } = useFormContext<GatheringFormValues>();
  return (
    <>
      <ul
        role="radiogroup"
        className="flex gap-1 mt-2 overflow-x-auto scrollbar-hide"
      >
        {PEOPLE_OPTIONS.map((option) => (
          <OptionChip
            key={option}
            {...register("headcount", { required: true })}
            value={option}
            label={`${option}명`}
            shape="square"
            className="font-roboto px-3.5"
          />
        ))}
      </ul>
    </>
  );
}

export default HeadcountStep;
