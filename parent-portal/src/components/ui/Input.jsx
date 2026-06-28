import React, { forwardRef } from "react";

export const Input = forwardRef(function Input(
  { label, error, type = "text", className = "", ...props },
  ref,
) {
  return (
    <div className="w-full">
      {label && (
        <label className="block font-body text-xs font-medium text-[var(--color-text-muted)] mb-1.5">
          {label}
        </label>
      )}
      <input
        ref={ref}
        type={type}
        className={`
          w-full py-2 px-3 border rounded-md text-sm font-body
          bg-white text-[var(--color-text)]
          placeholder:text-[var(--color-text-faint)]
          focus:border-[var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[rgba(27,67,50,0.15)]
          ${error ? "border-[var(--color-danger)]" : "border-[var(--color-border)]"}
          ${className}
        `}
        {...props}
      />
      {error && (
        <p className="font-body text-xs text-[var(--color-danger)] mt-1">{error}</p>
      )}
    </div>
  );
});

export default Input;
