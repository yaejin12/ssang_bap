import { forwardRef, InputHTMLAttributes, useId } from "react";

interface OptionChipProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
> {
  label: string;
  shape?: "round" | "square";
  className?: string;
}

const OptionChip = forwardRef<HTMLInputElement, OptionChipProps>(
  (
    { label, shape = "round", className = "", id: externalId, ...props },
    ref,
  ) => {
    const generatedId = useId();
    const id = externalId ?? generatedId;

    return (
      <li className="shrink-0 relative">
        <input
          ref={ref}
          type="radio"
          id={id}
          className="sr-only peer"
          {...props}
        />
        <label
          htmlFor={id}
          className={`cursor-pointer whitespace-nowrap text-xs flex-center font-normal border
            px-3 py-1.75 ${shape === "round" ? "rounded-full" : "rounded-md"}
            outline-default
            peer-checked:font-semibold peer-checked:border-primary peer-checked:text-primary-emphasis peer-checked:bg-primary-subtle
            peer-disabled:cursor-not-allowed peer-disabled:bg-border-subtle peer-disabled:text-text-quaternary peer-disabled:border-transparent
            ${className}`}
        >
          {label}
        </label>
      </li>
    );
  },
);

OptionChip.displayName = "OptionChip";

export default OptionChip;
