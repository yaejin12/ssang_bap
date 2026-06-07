import Image from "next/image";

const STEPS = [
  { step: 1, label: "날짜/시간" },
  { step: 2, label: "인원수" },
  { step: 3, label: "장소" },
  { step: 4, label: "모임소개" },
] as const;

type Props = {
  currentStep: number;
};

function StepIndicator({ currentStep }: Props) {
  return (
    <ol className="flex w-full p-2 select-none">
      {STEPS.map(({ step, label }) => {
        const isCompleted = step < currentStep;
        const isActive = step === currentStep;

        return (
          <li
            key={step}
            aria-current={isActive ? "step" : undefined}
            className="flex-1 flex flex-col items-center gap-3 p-2"
          >
            <div
              className={`w-6 h-6 rounded-full flex-center ${
                isActive
                  ? "bg-primary"
                  : isCompleted
                    ? "bg-primary-subtle"
                    : "bg-border-subtle"
              }`}
            >
              {isActive || isCompleted ? (
                <Image
                  src={
                    isActive
                      ? "/img/stepper_ck_active.svg"
                      : "/img/stepper_ck.svg"
                  }
                  alt=""
                  width={10}
                  height={10}
                />
              ) : (
                <span className="font-roboto text-[10px] font-semibold text-text-quaternary">
                  {step}
                </span>
              )}
            </div>
            <span
              className={`text-xs text-text-quaternary ${isActive ? "font-bold" : ""}`}
            >
              {label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export default StepIndicator;
