import React from "react";
import { useAuth } from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <header
      className="h-[60px] flex items-center shrink-0 bg-[var(--color-surface)] border-b border-[var(--color-border)]"
      style={{ minHeight: "60px" }}
    >
      <div className="w-full max-w-[860px] mx-auto px-6 flex justify-between items-center gap-2 min-w-0">
        <div className="font-display text-base font-bold text-[var(--color-primary)] truncate min-w-0">
          {import.meta.env.VITE_APP_NAME}
        </div>
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          {user && (
            <>
              <div className="text-right hidden sm:block max-w-[140px] md:max-w-none truncate">
                <div className="font-body text-sm font-medium text-[var(--color-text)] truncate">
                  {user.firstName} {user.lastName}
                </div>
                <div className="font-body text-xs text-[var(--color-text-muted)] truncate">{user.email}</div>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="font-body text-sm text-[var(--color-danger)] px-3 py-2 min-h-[2.5rem] rounded-md hover:bg-[var(--color-danger-bg)] transition"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
