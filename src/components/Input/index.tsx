import { InputHTMLAttributes } from "react";
import IconButton from "@/components/Button/IconButton";

type Variant = "elevated" | "filled";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  iconSrc?: string;
  iconAlt?: string;
  variant?: Variant;
  iconPosition?: "left" | "right";
  onIconClick?: () => void;
  error?: string;
}

function Input({
  variant,
  iconSrc,
  iconAlt,
  iconPosition,
  onIconClick,
  error,
  className = "",
  ...rest
}: InputProps) {
  const leftIcon = iconPosition === "left";
  const rightIcon = iconPosition === "right";

  const shadowClass =
    variant === "elevated" ? "shadow-[0_2px_8px_rgba(0,0,0,0.08)]" : "";

  const colorClass = error
    ? "border-[#FF616D] bg-white"
    : variant === "filled"
      ? "bg-border-subtle border-transparent focus:border-border focus:bg-white"
      : "bg-white border-transparent focus:border-gray-dark";

  const paddingClass = leftIcon
    ? "pl-10 pr-4"
    : rightIcon
      ? "pl-4 pr-10"
      : "px-4";

  return (
    <div className="w-full">
      <div className="relative">
        <input
          className={`h-12 w-full rounded-[10px] text-[14px] placeholder:text-[14px] placeholder:text-[#a2a2a2] outline-none border transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${shadowClass} ${colorClass} ${paddingClass} ${className}`}
          {...rest}
        />
        {iconSrc && (
          <span
            className={`absolute top-1/2 -translate-y-1/2 flex items-center ${leftIcon ? "left-4 " : "right-4"}`}
          >
            <IconButton
              src={iconSrc}
              alt={iconAlt}
              size={12}
              onClick={onIconClick}
            />
          </span>
        )}
      </div>
      {error && <p className="mt-1 text-[12px] text-[#FF616D]">{error}</p>}
    </div>
  );
}

export default Input;
