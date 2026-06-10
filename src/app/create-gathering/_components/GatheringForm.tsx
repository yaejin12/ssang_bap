"use client";
import { GatheringFormValues, StepHeaderContent } from "../_types";
import { FormProvider, useForm } from "react-hook-form";
import StepIndicator from "./StepIndicator";
import useSearchParam from "@/hooks/useSearchParam";
import DateStep from "./steps/DateStep";
import StepSubmitButton from "./StepSubmitButton";
import HeadcountStep from "./steps/HeadcountStep";
import StepHeader from "./StepHeader";
import RestaurantStep from "./steps/RestaurantStep";
import IntroStep from "./steps/IntroStep";
const STEP_HEADERS: Record<number, StepHeaderContent> = {
  1: {
    title: "식사 날짜를 정해볼까요?",
    sub: "함께할 날짜·시간을 정해주세요",
  },
  2: {
    title: "몇명이서 드실건가요?",
    sub: "본인 포함 인원을 선택해주세요.",
  },
  3: {
    title: "어디서 만날까요?",
    sub: "장소를 입력해 주세요.",
  },
  4: {
    title: "모임 소개를 해주세요",
    sub: "간단히 모임 소개를 해보세요.",
  },
} as Record<number, StepHeaderContent>;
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
