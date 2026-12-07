/**
 * ==============================================================================
 * Author: Mohab Emad Ibrhaim Hassan
 * Contact: 01061525548 (WhatsApp)
 * Email: mohab.emad3377@gmail.com
 * Project: DataPulse 7.0 Sentient Nexus Global Edition
 * Last Updated: 2025-12-11
 * ==============================================================================
 * 
 * Auth Guard Component
 * Protects routes and ensures user is authenticated before accessing content
 */

import React from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { LoadingScreen } from "./LoadingScreen";
import { getLoginUrl } from "@/const";

interface AuthGuardProps {
  children: React.ReactNode;
  requiredRole?: "admin" | "user";
  fallback?: React.ReactNode;
}

/**
 * AuthGuard Component
 * Wraps protected routes and ensures authentication
 * 
 * @param children - Content to display if authenticated
 * @param requiredRole - Required user role (optional)
 * @param fallback - Custom fallback component while loading
 */
export function AuthGuard({
  children,
  requiredRole,
  fallback,
}: AuthGuardProps) {
  const { user, loading, isAuthenticated } = useAuth();

  // Show loading screen while checking authentication
  if (loading) {
    return fallback || <LoadingScreen message="Verifying your access..." />;
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    window.location.href = getLoginUrl();
    return null;
  }

  // Check role if required
  if (requiredRole && user?.role !== requiredRole) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-2">
            Access Denied
          </h1>
          <p className="text-foreground/60">
            You don't have permission to access this page.
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

/**
 * useAuthGuard Hook
 * Hook version of AuthGuard for more control
 */
export function useAuthGuard(requiredRole?: "admin" | "user") {
  const { user, loading, isAuthenticated } = useAuth();

  const isAuthorized =
    isAuthenticated &&
    (!requiredRole || user?.role === requiredRole);

  return {
    loading,
    isAuthorized,
    user,
    isAuthenticated,
  };
}

export default AuthGuard;
