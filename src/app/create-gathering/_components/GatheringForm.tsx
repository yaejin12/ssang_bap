"use client";
import { GatheringFormValues } from "../_types";
import { FormProvider, useForm } from "react-hook-form";
import StepIndicator from "./StepIndicator";
import useSearchParam from "@/hooks/useSearchParam";
import DateStep from "./steps/DateStep";
import StepSubmitButton from "./StepSubmitButton";
import HeadcountStep from "./steps/HeadcountStep";
import StepHeader from "./StepHeader";
import RestaurantStep from "./steps/RestaurantStep";
import IntroStep from "./steps/IntroStep";
import { STEP_HEADERS } from "@/constants";

export default function GatheringForm() {
  const methods = useForm<GatheringFormValues>();
  const { value } = useSearchParam("step", "1");
  const currentStep = Number(value);
  const header = STEP_HEADERS[currentStep];

  return (
    <FormProvider {...methods}>
      <div className="pt-13.75 flex flex-col justify-between h-dvh w-full">
        <StepIndicator currentStep={currentStep} />

        <div className="flex flex-col gap-1 flex-1 px-8 overflow-x-hidden min-w-0">
          <StepHeader {...header} />
          {currentStep === 1 && <DateStep />}
          {(currentStep === 2 || currentStep === 3) && <HeadcountStep />}
          {currentStep === 3 && <RestaurantStep />}
          {currentStep === 4 && <IntroStep />}
        </div>
        <div className="pb-8 pt-4 inner-padding bg-white">
          <StepSubmitButton currentStep={currentStep} />
        </div>
      </div>
    </FormProvider>
  );
}
