// src/components/ProtectedRoute.jsx
import React from "react";
import useAuth from "../hooks/useAuth";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, requiredRole }) {
  const { user, role, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/signin" replace />;
  if (requiredRole && role !== requiredRole)
    return <div className="p-6">Access denied</div>;
  return children;
}
