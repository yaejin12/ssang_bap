import React from "react";

type TagVariant = "primary" | "primary-sub" | "gray" | "gray-light";

const variantStyles: Record<TagVariant, string> = {
  primary: "bg-primary text-white",
  "primary-sub": "bg-primary-subtle text-primary",
  gray: "bg-text-tertiary text-white",
  "gray-light": "bg-border-subtle text-text-tertiary",
};

export interface TagProps {
  label: string;
  variant?: TagVariant;
}

function Tag({ label, variant = "gray-light" }: TagProps) {
  return (
    <span
      className={`shrink-0 text-[11px] font-normal px-1 py-0.75 rounded-b-sm leading-none ${variantStyles[variant]}`}
    >
      {label}
    </span>
  );
}

export default Tag;
