import React from 'react';
import { Navigate } from 'react-router-dom';

interface ProtectedRouteProps {
  isAuthenticated: boolean;
  element: React.ReactNode;
}

export function ProtectedRoute({ isAuthenticated, element }: ProtectedRouteProps) {
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return element as React.ReactElement;
}
