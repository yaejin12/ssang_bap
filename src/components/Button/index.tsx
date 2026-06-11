import { ButtonHTMLAttributes, ReactNode } from "react";
import Image from "next/image";
import { twMerge } from "tailwind-merge";

export type ButtonVariant =
  | "filled"
  | "outlined"
  | "neutral"
  | "kakao"
  | "naver"
  | "google"
  | "map";
export type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  filled: "bg-primary text-white",
  outlined: "border border-primary text-primary bg-transparent",
  neutral: "bg-transparent text-text-primary border border-border",
  kakao: "bg-[#FDE500] text-[#381E1F]",
  naver: "bg-[#03C75A] text-white",
  google: "bg-white border border-border text-text-primary",
  map: "bg-white shadow-md text-text-secondary rounded-full w-fit h-9.5 text-[12px] font-medium px-3.5 py-0",
};

const SIZE_CLASS: Record<ButtonSize, string> = {
  sm: "h-10 text-[13px]",
  md: "h-[49px] text-[14px]",
  lg: "h-14 text-[15px]",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: string;
  rightIcon?: string;
  children?: ReactNode;
}

function Button({
  variant = "filled",
  size,
  leftIcon,
  rightIcon,
  label,
  children,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={twMerge(
        `w-full rounded-lg font-bold relative flex items-center justify-center 
        disabled:bg-border disabled:text-text-quaternary disabled:border-transparent cursor-pointer disabled:cursor-not-allowed 
        gap-1 select-none ${VARIANT_CLASS[variant]} ${size ? SIZE_CLASS[size] : ""}`,
        className,
      )}
      {...props}
    >
      {leftIcon && (
        <Image
          className="absolute left-4"
          src={leftIcon}
          alt=""
          width={19}
          height={19}
        />
      )}
      {label}
      {children}
      {rightIcon && <Image src={rightIcon} alt="" width={19} height={19} />}
    </button>
  );
}

export default Button;
