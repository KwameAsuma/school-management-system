export function Modal({ isOpen, title, children, onClose, footer }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50 p-4 overflow-y-auto"
      style={{ backgroundColor: "rgba(0,0,0,0.45)" }}
    >
      <div className="bg-[var(--color-surface)] rounded-lg w-full max-w-[480px] max-h-[90vh] flex flex-col my-auto shadow-modal">
        <div className="px-7 pt-7 pb-0 shrink-0">
          <h2 className="font-display text-lg font-semibold text-[var(--color-text)] mb-4">
            {title}
          </h2>
        </div>
        <div className="px-7 py-4 overflow-y-auto min-h-0 font-body text-sm text-[var(--color-text)]">
          {children}
        </div>
        {footer && (
          <div className="px-7 py-4 flex flex-row justify-end gap-2 shrink-0 border-t border-[var(--color-border)]">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
