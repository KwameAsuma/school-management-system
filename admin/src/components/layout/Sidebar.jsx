import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Bell,
  MessageSquare,
  LogOut,
  X,
} from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { memo, useCallback } from "react";

const MANAGEMENT_LINKS = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
  { icon: Users, label: "Students", path: "/students" },
];

const COMMUNICATION_LINKS = [
  { icon: Bell, label: "Announcements", path: "/announcements" },
  { icon: MessageSquare, label: "AI Assistant", path: "/ai" },
];

const SidebarComponent = ({ isOpen = false, onClose }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = useCallback(async () => {
    await logout();
    navigate("/login");
  }, [logout, navigate]);

  const handleNav = useCallback(() => {
    onClose?.();
  }, [onClose]);

  const NavLink = ({ link }) => {
    const isActive = location.pathname === link.path;
    return (
      <Link
        to={link.path}
        onClick={handleNav}
        className={`
          flex items-center gap-3 py-2.5 px-4 rounded-md text-sm font-medium transition
          ${isActive
            ? "text-[var(--sidebar-text-active)] bg-[var(--sidebar-item-active)] border-l-[3px] border-l-[var(--sidebar-accent)] pl-[13px]"
            : "text-[var(--sidebar-text)] hover:bg-[var(--sidebar-item-hover)]"
          }
        `}
      >
        <link.icon size={18} strokeWidth={2} className="shrink-0" />
        <span>{link.label}</span>
      </Link>
    );
  };

  return (
    <aside
      className={`
        fixed lg:static inset-y-0 left-0 z-40
        w-[240px] lg:w-[240px]
        flex flex-col
        transform transition-transform duration-200 ease-out
        ${isOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0
      `}
      style={{ background: "var(--sidebar-bg)" }}
    >
      <div className="flex items-center justify-between px-4 py-5 shrink-0">
        <h1 className="font-display text-base font-bold text-white truncate">
          {import.meta.env.VITE_APP_NAME}
        </h1>
        <button
          type="button"
          onClick={onClose}
          className="lg:hidden p-2 -m-2 rounded-md text-white/75 hover:bg-[var(--sidebar-item-hover)]"
          aria-label="Close menu"
        >
          <X size={18} strokeWidth={2} />
        </button>
      </div>

      <nav className="flex-1 px-0 space-y-0 overflow-y-auto min-h-0">
        <div className="sidebar-section-label font-body">Management</div>
        <div className="px-3 space-y-0.5">
          {MANAGEMENT_LINKS.map((link) => (
            <NavLink key={link.path} link={link} />
          ))}
        </div>
        <div className="sidebar-section-label font-body">Communication</div>
        <div className="px-3 space-y-0.5">
          {COMMUNICATION_LINKS.map((link) => (
            <NavLink key={link.path} link={link} />
          ))}
        </div>
      </nav>

      <button
        type="button"
        onClick={handleLogout}
        className="m-3 flex items-center gap-3 py-2.5 px-4 rounded-md text-sm font-medium text-[var(--sidebar-text)] hover:bg-[var(--sidebar-item-hover)] hover:text-white transition min-h-[2.75rem]"
      >
        <LogOut size={18} strokeWidth={2} className="shrink-0" />
        <span>Logout</span>
      </button>
    </aside>
  );
};

SidebarComponent.displayName = "Sidebar";
export const Sidebar = memo(SidebarComponent);
