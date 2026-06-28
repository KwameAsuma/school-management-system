import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export function ProtectedRoute({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  // Ensure role is parent  
  if (user.role !== "parent") return <Navigate to="/login" replace />;
  return children;
}
export default ProtectedRoute;
