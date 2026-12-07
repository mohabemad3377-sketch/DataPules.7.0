/**
 * ==============================================================================
 * Author: Mohab Emad Ibrhaim Hassan
 * Contact: 01061525548 (WhatsApp)
 * Email: mohab.emad3377@gmail.com
 * Project: DataPulse 7.0 Sentient Nexus Global Edition
 * Last Updated: 2025-12-05
 * ==============================================================================
 * 
 * Dashboard Page
 * Main dashboard component displaying analytics, data visualization, and key metrics.
 * This page serves as the central hub for monitoring DataPulse system performance.
 */

import { useAuth } from "@/_core/hooks/useAuth";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, BarChart3, TrendingUp, Users, Activity } from "lucide-react";
import { useLocation } from "wouter";
import { getLoginUrl } from "@/const";

/**
 * Dashboard Component
 * Displays the main dashboard with analytics, metrics, and system status.
 * Requires authentication to access.
 */
export default function Dashboard() {
  const { user, loading, isAuthenticated } = useAuth();
  const [, navigate] = useLocation();

  // Redirect to login if not authenticated
  if (!loading && !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="p-8 max-w-md w-full">
          <h1 className="text-2xl font-bold mb-4">Access Required</h1>
          <p className="text-foreground/60 mb-6">
            Please log in to access the dashboard.
          </p>
          <Button
            onClick={() => (window.location.href = getLoginUrl())}
            className="w-full"
          >
            Log In
          </Button>
        </Card>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="animate-spin w-8 h-8 text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                DataPulse Dashboard
              </h1>
              <p className="text-foreground/60 mt-1">
                Welcome back, {user?.name || "User"}!
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-foreground/60">
                {user?.email}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Active Agents Card */}
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-foreground/60 mb-2">Active Agents</p>
                <p className="text-3xl font-bold text-foreground">12</p>
              </div>
              <Activity className="w-10 h-10 text-primary/20" />
            </div>
          </Card>

          {/* Data Sources Card */}
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-foreground/60 mb-2">Data Sources</p>
                <p className="text-3xl font-bold text-foreground">8</p>
              </div>
              <BarChart3 className="w-10 h-10 text-primary/20" />
            </div>
          </Card>

          {/* Total Users Card */}
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-foreground/60 mb-2">Total Users</p>
                <p className="text-3xl font-bold text-foreground">45</p>
              </div>
              <Users className="w-10 h-10 text-primary/20" />
            </div>
          </Card>

          {/* Growth Rate Card */}
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-foreground/60 mb-2">Growth Rate</p>
                <p className="text-3xl font-bold text-foreground">+24%</p>
              </div>
              <TrendingUp className="w-10 h-10 text-primary/20" />
            </div>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Analytics Chart Placeholder */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              System Performance
            </h2>
            <div className="h-64 bg-muted/20 rounded flex items-center justify-center">
              <p className="text-foreground/40">Chart placeholder</p>
            </div>
          </Card>

          {/* Activity Feed Placeholder */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Recent Activity
            </h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4 pb-4 border-b border-border">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                <div className="flex-1">
                  <p className="text-sm text-foreground">Agent 1 started</p>
                  <p className="text-xs text-foreground/60">2 hours ago</p>
                </div>
              </div>
              <div className="flex items-center gap-4 pb-4 border-b border-border">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                <div className="flex-1">
                  <p className="text-sm text-foreground">Data sync completed</p>
                  <p className="text-xs text-foreground/60">4 hours ago</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                <div className="flex-1">
                  <p className="text-sm text-foreground">New user registered</p>
                  <p className="text-xs text-foreground/60">6 hours ago</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">
            Quick Actions
          </h2>
          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              onClick={() => navigate("/agents")}
            >
              Manage Agents
            </Button>
            <Button variant="outline">View Reports</Button>
            <Button variant="outline">Configure Settings</Button>
            <Button variant="outline">Export Data</Button>
          </div>
        </Card>
      </main>
    </div>
  );
}
