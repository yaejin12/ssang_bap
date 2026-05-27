import { ButtonHTMLAttributes } from "react";
import Image from "next/image";
import { twMerge } from "tailwind-merge";

export type ButtonVariant =
  | "filled"
  | "outlined"
  | "neutral"
  | "kakao"
  | "naver"
  | "google"
  | "elevated";

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  filled: "bg-primary text-white",
  outlined: "border border-primary text-primary bg-transparent",
  neutral: "bg-transparent text-text-primary border border-border",
  kakao: "bg-[#FDE500] text-[#381E1F]",
  naver: "bg-[#03C75A] text-white",
  google: "bg-white border border-border text-text-primary",
  elevated: "bg-white shadow-md text-text-primary",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
  variant?: ButtonVariant;
  leftIcon?: string;
  rightIcon?: string;
}

function Button({
  variant = "filled",
  leftIcon,
  rightIcon,
  label,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={twMerge(
        `w-full h-12.25 rounded-lg text-[14px] font-bold relative flex items-center justify-center disabled:bg-border disabled:text-text-quaternary disabled:border-transparent ${VARIANT_CLASS[variant]}`,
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
      {rightIcon && <Image src={rightIcon} alt="" width={19} height={19} />}
    </button>
  );
}

export default Button;
