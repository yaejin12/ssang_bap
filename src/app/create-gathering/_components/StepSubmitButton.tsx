"use client";

import Button from "@/components/Button";
import useSearchParam from "@/hooks/useSearchParam";
import { useFormContext, useWatch } from "react-hook-form";
import { GatheringFormValues } from "../_types";

const STEP_FIELDS: Record<number, (keyof GatheringFormValues)[]> = {
  1: ["date", "time"],
  2: ["headcount"],
  3: ["restaurant"],
  4: ["intro"],
};

type Props = {
  currentStep: number;
};

function StepSubmitButton({ currentStep }: Props) {
  const { handleSubmit, control } = useFormContext<GatheringFormValues>();
  const { pushValue } = useSearchParam("step", "1");

  const values = useWatch({ control, name: STEP_FIELDS[currentStep] });
  const isValid = values.every(
    (v) => v !== undefined && v !== "" && v !== null,
  );

  const handleNext = () => {
    if (currentStep === 4) {
      handleSubmit((data) => {})();
    } else {
      pushValue(String(currentStep + 1));
    }
  };

  return (
    <Button
      label={currentStep === 4 ? "모임만들기" : "다음"}
      size="md"
      variant="filled"
      disabled={!isValid}
      onClick={handleNext}
    />
  );
}

export default StepSubmitButton;
