import { TextareaHTMLAttributes } from "react";

type Variant = "filled" | "outline";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  variant?: Variant;
  error?: string;
  className?: string;
}

function Textarea({ variant, error, className = "", ...rest }: TextareaProps) {
  const colorClass = error
    ? "border-[#FF616D] bg-white"
    : variant === "filled"
      ? "bg-border-subtle border-transparent focus:border-text-secondary focus:bg-white"
      : "bg-white border-border focus:border-text-secondary";

  return (
    <div className="w-full">
      <textarea
        className={`w-full h-30 rounded-lg text-[14px] outline-none border scrollbar-thin
          transition-colors px-3 py-3 resize-none disabled:opacity-50 disabled:cursor-not-allowed
          ${colorClass} ${className}`}
        {...rest}
      />
      {error && (
        <p className="mt-1 pl-1.5 text-[12px] text-[#FF616D]">{error}</p>
      )}
    </div>
  );
}

export default Textarea;
