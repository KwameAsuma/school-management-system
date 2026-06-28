import React from "react";

export function Card({ children, className = "" }) {
  return (
    <div
      className={`
        bg-[var(--color-surface)] border border-[var(--color-border)]
        rounded-md p-5 sm:px-6 min-w-0 font-body
        shadow-[0_1px_3px_rgba(0,0,0,0.06)]
        ${className}
      `}
    >
      {children}
    </div>
  );
}

export default Card;
