/**
 * ==============================================================================
 * Author: Mohab Emad Ibrhaim Hassan
 * Contact: 01061525548 (WhatsApp)
 * Email: mohab.emad3377@gmail.com
 * Project: DataPulse 7.0 Sentient Nexus Global Edition
 * Last Updated: 2025-12-11
 * ==============================================================================
 * 
 * Main Application Router & Layout
 * This file defines the core routing structure and layout for the DataPulse application.
 * It includes authentication handling, theme management, and navigation setup.
 */

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Agents from "./pages/Agents";
import { AuthGuard } from "./components/AuthGuard";
import { LoadingScreen } from "./components/LoadingScreen";
import { useAuth } from "@/_core/hooks/useAuth";

/**
 * Router Component
 * Defines all application routes and their corresponding page components.
 * Routes are organized by access level (public, authenticated, admin).
 */
function Router() {
  const { loading } = useAuth();

  // Show loading screen while checking authentication
  if (loading) {
    return <LoadingScreen message="Initializing DataPulse..." />;
  }

  return (
    <Switch>
      {/* Public Routes */}
      <Route path={"/"} component={Home} />
      
      {/* Protected Routes */}
      <Route 
        path={"/dashboard"} 
        component={() => (
          <AuthGuard>
            <Dashboard />
          </AuthGuard>
        )} 
      />
      <Route 
        path={"/agents"} 
        component={() => (
          <AuthGuard>
            <Agents />
          </AuthGuard>
        )} 
      />
      
      {/* Error Routes */}
      <Route path={"/404"} component={NotFound} />
      
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

/**
 * App Component
 * Root component that wraps the entire application with necessary providers:
 * - ErrorBoundary: Catches React errors and displays fallback UI
 * - ThemeProvider: Manages theme state (light/dark mode)
 * - TooltipProvider: Enables tooltip functionality across the app
 * - Toaster: Displays toast notifications
 */
function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
