import { useAuth } from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { LogOut, Menu } from "lucide-react";
import { memo, useCallback } from "react";

const TopbarComponent = ({ onMenuClick }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = useCallback(async () => {
    await logout();
    navigate("/login");
  }, [logout, navigate]);

  if (!user) {
    return null;
  }

  return (
    <header
      className="h-14 flex justify-between items-center gap-2 shrink-0 px-4 sm:px-6 border-b border-[var(--color-border)] bg-[var(--color-surface)]"
      style={{ minHeight: "56px" }}
    >
      <div className="flex items-center gap-2 min-w-0">
        <button
          type="button"
          onClick={onMenuClick}
          className="lg:hidden p-2 -ml-2 rounded-md text-[var(--color-text-muted)] hover:bg-[var(--color-surface-2)]"
          aria-label="Open menu"
        >
          <Menu size={20} strokeWidth={2} />
        </button>
        <h2 className="font-display text-base font-semibold text-[var(--color-text)] truncate">
          {import.meta.env.VITE_APP_NAME}
        </h2>
      </div>

      <div className="flex items-center gap-2 sm:gap-4 shrink-0">
        <div className="text-right hidden sm:block max-w-[120px] md:max-w-none truncate">
          <p className="text-sm font-medium text-[var(--color-text)] truncate">
            {user.firstName} {user.lastName}
          </p>
          <p className="text-xs text-[var(--color-text-muted)] truncate">{user.email}</p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="p-2 min-h-[2.5rem] min-w-[2.5rem] flex items-center justify-center rounded-md text-[var(--color-text-muted)] hover:text-[var(--color-danger)] hover:bg-[var(--color-danger-bg)] transition"
          title="Logout"
          aria-label="Logout"
        >
          <LogOut size={18} strokeWidth={2} />
        </button>
      </div>
    </header>
  );
};

TopbarComponent.displayName = "Topbar";
export const Topbar = memo(TopbarComponent);
