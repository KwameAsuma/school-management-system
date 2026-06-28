import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button";

export function NotFound() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[var(--color-bg)]">
      <div className="text-center">
        <h1 className="font-display text-5xl font-bold text-[var(--color-text)] mb-2">404</h1>
        <p className="font-body text-sm text-[var(--color-text-muted)] mb-6">Page not found.</p>
        <Link to="/dashboard">
          <Button>Back to Dashboard</Button>
        </Link>
      </div>
    </div>
  );
}
