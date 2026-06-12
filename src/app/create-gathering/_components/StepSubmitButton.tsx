"use client";

import Button from "@/components/Button";
import useSearchParam from "@/hooks/useSearchParam";
import { useFormContext, useWatch } from "react-hook-form";
import { GatheringFormValues } from "../_types";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { setCreatedId } from "@/store/slices/gatheringSlice";
import CompleteModal from "@/components/Modal/CompleteModal";
import { createGatheringAction } from "@/feature/gathering/actions/createGathering.action";
import { isEmptyValue } from "@/utils/validation";

const STEP_FIELDS: Record<number, (keyof GatheringFormValues)[]> = {
  1: ["date", "time"],
  2: ["headcount"],
  3: ["restaurant"],
  4: ["intro"],
};

// 필수 필드를 순서대로 검사해, 값이 비어있는 첫 번째 단계 번호를 반환합니다.
// 모든 단계가 유효하면 null을 반환합니다.
const getInvalidStep = (data: GatheringFormValues) => {
  const steps = Object.keys(STEP_FIELDS)
    .map(Number)
    .sort((a, b) => a - b);

  for (const step of steps) {
    const hasEmptyField = STEP_FIELDS[step].some((field) =>
      isEmptyValue(data[field]),
    );

    if (hasEmptyField) return step;
  }

  return null;
};

type Props = {
  currentStep: number;
};

function StepSubmitButton({ currentStep }: Props) {
  // 상태관리 ======
  const router = useRouter();
  const dispatch = useDispatch();

  const { handleSubmit, control } = useFormContext<GatheringFormValues>();
  const { pushValue } = useSearchParam("step", "1");
  const [isLoading, setIsLoading] = useState(false);
  const values = useWatch({ control, name: STEP_FIELDS[currentStep] });

  // disabled 처리를 위한 검증
  const isValid = values.every(
    (v) => v !== undefined && v !== "" && v !== null,
  );

  const [error, setError] = useState<string | null>(null);
  // api =======
  const onSubmitCreateGathering = async (data: GatheringFormValues) => {
    if (isLoading) return;
    const { restaurant, date, time, headcount, intro } = data;

    const invalidStep = getInvalidStep(data);

    if (invalidStep !== null || !date || !restaurant) {
      setError("정보가 누락되었습니다. 다시 입력해주세요.");
      pushValue(String(invalidStep));
      return;
    }

    setIsLoading(true);

    //   "2026-06-09" 형식으로
    const dateStr = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0"),
    ].join("-");

    try {
      const result = await createGatheringAction({
        restaurant,
        intro,
        meeting_at: `${dateStr}T${time}:00`,
        max_members: headcount,
      });

      if (result.success) {
        dispatch(setCreatedId(result.id));
        router.push("/");
      } else {
        setError(result.error || "모임 생성에 실패했습니다.");
      }
    } catch (err) {
      console.error(err);
      setError("네트워크 오류가 발생했습니다.");
    } finally {
      setIsLoading(false);
    }
  };
  // 함수 =======
  const handleNext = () => {
    if (currentStep === 4) {
      handleSubmit(onSubmitCreateGathering)();
    } else {
      pushValue(String(currentStep + 1));
    }
  };

  return (
    <>
      <Button
        label={currentStep === 4 ? "모임만들기" : "다음"}
        size="md"
        variant="filled"
        disabled={!isValid}
        onClick={handleNext}
      />
      <CompleteModal
        variant="error"
        isOpen={!!error}
        onClose={() => setError(null)}
        title="모임 생성 실패"
        description={error ?? ""}
      />
    </>
  );
}

export default StepSubmitButton;
