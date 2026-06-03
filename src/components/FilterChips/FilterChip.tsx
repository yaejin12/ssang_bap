import Image from "next/image";
import { ButtonHTMLAttributes } from "react";

export interface FilterChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  iconUrl?: string;
  isActive?: boolean;
  shape?: "round" | "square";
}

function FilterChip({ label, iconUrl, isActive, shape = "round", ...props }: FilterChipProps) {
  return (
    <li className="shrink-0">
      <button
        {...props}
        aria-pressed={isActive}
        className={`whitespace-nowrap text-[13px] flex-center px-3.5 py-1.5 ${shape === "round" ? "rounded-full" : "rounded-lg"} font-medium gap-1.25 border ${isActive ? "border-text-quaternary font-semibold text-text-primary" : "border-border text-text-tertiary"}`}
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
