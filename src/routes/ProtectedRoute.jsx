import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth(); // endi bu mavjud 🔥

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
