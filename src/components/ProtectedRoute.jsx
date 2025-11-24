// src/components/ProtectedRoute.jsx
import React from "react";
import useAuth from "../hooks/useAuth";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, requiredRole }) {
  const { user, role, loading } = useAuth();

  if (loading) return <div className="p-6 text-center">Loading...</div>;

  // ❌ Not logged in → redirect to signin
  if (!user) return <Navigate to="/signin" replace />;

  // ❌ Role mismatch (admin only route)
  if (requiredRole && role !== requiredRole)
    return <Navigate to="/campaigns" replace />;

  return children;
}
