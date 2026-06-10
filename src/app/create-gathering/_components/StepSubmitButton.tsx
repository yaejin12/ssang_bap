"use client";

import Button from "@/components/Button";
import useSearchParam from "@/hooks/useSearchParam";
import { useFormContext, useWatch } from "react-hook-form";
import { GatheringFormValues } from "../_types";
import { useState } from "react";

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
  const [isLoading, setIsLoading] = useState(false);
  const values = useWatch({ control, name: STEP_FIELDS[currentStep] });
  const isValid = values.every(
    (v) => v !== undefined && v !== "" && v !== null,
  );

  const onSubmitCreateGathering = async (data: GatheringFormValues) => {
    if (isLoading) return;
    const { restaurant, date, time, headcount, intro } = data;
    if (!date) return;

    setIsLoading(true);

    //   "2026-06-09" 형식으로
    const dateStr = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0"),
    ].join("-");

    const formData = {
      restaurant: restaurant,
      intro: intro,
      meeting_at: `${dateStr}T${time}:00`,
      max_members: headcount,
    };

    try {
      await fetch("/api/gatherings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNext = () => {
    if (currentStep === 4) {
      // /api/gatherings
      handleSubmit(onSubmitCreateGathering)();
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
