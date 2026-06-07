import { InputHTMLAttributes, useRef } from "react";
import IconButton from "@/components/Button/IconButton";
import Image from "next/image";

type Variant = "elevated" | "filled" | "outline";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  iconSrc?: string;
  iconAlt?: string;
  variant?: Variant;
  iconSize?: number;
  iconPosition?: "left" | "right";
  onIconClick?: () => void;
  onClear?: () => void;
  error?: string;
}

function Input({
  variant,
  iconSrc,
  iconAlt,
  iconSize = 12,
  iconPosition,
  onIconClick,
  error,
  onClear,
  className = "",
  ...rest
}: InputProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const leftIcon = iconPosition === "left";
  const rightIcon = iconPosition === "right";

  const shadowClass = variant === "elevated" ? "shadow-float" : "";

  const colorClass = error
    ? "border-[#FF616D] bg-white"
    : variant === "filled"
      ? "bg-border-subtle border-transparent focus:border-text-secondary focus:bg-white"
      : "bg-white border-border focus:border-text-secondary";

  const paddingClass = leftIcon
    ? "pl-10 pr-4"
    : rightIcon
      ? "pl-4 pr-10"
      : "px-4";

  const handleClear = () => {
    if (inputRef.current) {
      inputRef.current.value = "";
      inputRef.current.focus();
    }
    onClear?.();
  };

  return (
    <div className="w-full">
      <div className="relative group">
        <input
          ref={inputRef}
          className={`h-12 w-full rounded-[10px] text-[14px] outline-none border transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${shadowClass} ${colorClass} ${paddingClass} ${className}`}
          {...rest}
        />
        {iconSrc && (
          <span
            className={`absolute top-1/2 -translate-y-1/2 flex items-center ${leftIcon ? "left-4 " : "right-4"}`}
          >
            {onIconClick ? (
              <IconButton
                src={iconSrc}
                alt={iconAlt}
                size={iconSize}
                onClick={onIconClick}
              />
            ) : (
              <Image
                src={iconSrc}
                alt={iconAlt ?? ""}
                width={iconSize}
                height={iconSize}
              />
            )}
          </span>
        )}
        <IconButton
          src="/img/close.svg"
          className="absolute top-1/2 -translate-y-1/2 right-4 p-1.25 invisible group-focus-within:visible"
          size={9}
          onClick={handleClear}
        />
      </div>
      {error && (
        <p className="mt-1 pl-1.5 text-[12px] text-[#FF616D]">{error}</p>
      )}
    </div>
  );
}

export default Input;
