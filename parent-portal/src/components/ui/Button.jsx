import React from "react";
import { Spinner } from "./Spinner";

export function Button({
  children,
  variant = "primary",
  size = "md",
  disabled = false,
  loading = false,
  className = "",
  ...props
}) {
  const baseStyles =
    "font-body font-medium rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed relative inline-flex items-center justify-center";

  const variants = {
    primary:
      "bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-hover)]",
    secondary:
      "bg-transparent border border-[var(--color-border-strong)] text-[var(--color-text)] hover:bg-[var(--color-surface-2)]",
    danger: "bg-[var(--color-danger)] text-white hover:opacity-90",
    outline:
      "bg-transparent border border-[var(--color-border-strong)] text-[var(--color-text)] hover:bg-[var(--color-surface-2)]",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-14",
    md: "px-[18px] py-2.5 text-14",
    lg: "px-6 py-3 text-14",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <>
          <span className="invisible pointer-events-none">{children}</span>
          <span className="absolute inset-0 flex items-center justify-center">
            <Spinner size="sm" className="w-4 h-4" />
          </span>
        </>
      ) : (
        children
      )}
    </button>
  );
}

export default Button;
