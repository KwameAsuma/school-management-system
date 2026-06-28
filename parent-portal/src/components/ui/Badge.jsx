import React from "react";

export function Badge({ children, variant = "default", className = "" }) {
  const variants = {
    default:
      "text-[var(--color-text-muted)] bg-[var(--color-surface-2)]",
    success:
      "text-[var(--color-success)] bg-[var(--color-success-bg)]",
    warning:
      "text-[var(--color-warning)] bg-[var(--color-warning-bg)]",
    danger:
      "text-[var(--color-danger)] bg-[var(--color-danger-bg)]",
    blue:
      "text-[var(--color-info)] bg-[var(--color-info-bg)]",
    outline:
      "border border-[var(--color-border)] text-[var(--color-text-muted)] bg-transparent",
  };

  return (
    <span
      className={`
        inline-block font-body text-[11px] font-semibold uppercase tracking-[0.6px]
        rounded-sm py-0.5 px-2
        ${variants[variant] || variants.default} ${className}
      `}
    >
      {children}
    </span>
  );
}

export default Badge;
