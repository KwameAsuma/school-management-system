import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/Button";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--color-bg)]">
      <div className="text-center">
        <h1 className="font-display text-5xl font-bold text-[var(--color-text)]">404</h1>
        <p className="font-body text-sm text-[var(--color-text-muted)] mt-2">Page not found.</p>
        <Button onClick={() => navigate("/home")} className="mt-6">
          Go back to Home
        </Button>
      </div>
    </div>
  );
}
