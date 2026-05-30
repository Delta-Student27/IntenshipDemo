import type { SelectHTMLAttributes } from "react";

interface SelectProps
  extends SelectHTMLAttributes<HTMLSelectElement> {}

export default function Select({
  children,
  className = "",
  ...props
}: SelectProps) {
  return (
    <select
      className={`w-full rounded-lg border border-gray-300 px-3 py-2 ${className}`}
      {...props}
    >
      {children}
    </select>
  );
}