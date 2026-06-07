import Image from "next/image";
import { ButtonHTMLAttributes } from "react";

export interface FilterChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  iconUrl?: string;
  isActive?: boolean;
  shape?: "round" | "square";
  className?: string;
}

function FilterChip({
  label,
  iconUrl,
  isActive,
  shape = "round",
  className,
  ...props
}: FilterChipProps) {
  return (
    <li className="shrink-0">
      <button
        {...props}
        aria-pressed={isActive}
        className={`whitespace-nowrap text-xs flex-center font-normal gap-1.25 border 
          px-3 py-1.75 ${shape === "round" ? "rounded-full" : "rounded-md"} 
          ${isActive ? "border-text-quaternary font-semibold text-text-secondary" : "outline-default"} ${className}`}
      >
        {label}
        {iconUrl && (
          <Image
            src={iconUrl}
            alt=""
            width={9}
            height={9}
            className="object-contain"
          />
        )}
      </button>
    </li>
  );
}

export default FilterChip;
