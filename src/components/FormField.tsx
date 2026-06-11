interface FormFieldProps {
  label: string;
  children: React.ReactNode;
  required?: boolean;
  className?: string;
}

export default function FormField({
  label,
  children,
  required,
  className,
}: FormFieldProps) {
  return (
    <div className={className}>
      <p
        className={`text-[14px] font-bold mb-2 ${required ? "after:content-['*'] after:text-primary after:ml-0.5 after:inline-block after:relative after:-top-1 after:text-[14px]" : ""}`}
      >
        {label}
      </p>
      {children}
    </div>
  );
}
