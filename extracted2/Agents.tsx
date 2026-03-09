/**
 * ==============================================================================
 * Author: Mohab Emad Ibrhaim Hassan
 * Contact: 01061525548 (WhatsApp)
 * Email: mohab.emad3377@gmail.com
 * Project: DataPulse 7.0 Sentient Nexus Global Edition
 * Last Updated: 2025-12-05
 * ==============================================================================
 * 
 * Agents Management Page
 * Component for managing AI agents, their configurations, and monitoring their status.
 * Allows users to create, update, delete, and monitor intelligent agents.
 */

import { useAuth } from "@/_core/hooks/useAuth";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, Plus, Edit2, Trash2, Power, AlertCircle } from "lucide-react";
import { useLocation } from "wouter";
import { getLoginUrl } from "@/const";

/**
 * Agent Interface
 * Defines the structure of an agent object
 */
interface Agent {
  id: string;
  name: string;
  status: "active" | "inactive" | "error";
  type: string;
  lastUpdated: string;
  description: string;
}

/**
 * Agents Component
 * Displays a list of AI agents with management capabilities.
 * Requires authentication to access.
 */
export default function Agents() {
  const { user, loading, isAuthenticated } = useAuth();
  const [, navigate] = useLocation();

  // Mock data for agents
  const mockAgents: Agent[] = [
    {
      id: "1",
      name: "Data Collector Agent",
      status: "active",
      type: "Data Collection",
      lastUpdated: "2025-12-05 10:30",
      description: "Collects data from multiple sources in real-time",
    },
    {
      id: "2",
      name: "Analytics Agent",
      status: "active",
      type: "Analytics",
      lastUpdated: "2025-12-05 09:15",
      description: "Performs advanced data analysis and generates insights",
    },
    {
      id: "3",
      name: "Alert Agent",
      status: "inactive",
      type: "Monitoring",
      lastUpdated: "2025-12-04 16:45",
      description: "Monitors system health and sends alerts",
    },
  ];

  // Redirect to login if not authenticated
  if (!loading && !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="p-8 max-w-md w-full">
          <h1 className="text-2xl font-bold mb-4">Access Required</h1>
          <p className="text-foreground/60 mb-6">
            Please log in to access the agents management page.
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

  /**
   * Get status badge color based on agent status
   */
  const getStatusColor = (status: Agent["status"]) => {
    switch (status) {
      case "active":
        return "bg-green-500/10 text-green-700 border-green-200";
      case "inactive":
        return "bg-gray-500/10 text-gray-700 border-gray-200";
      case "error":
        return "bg-red-500/10 text-red-700 border-red-200";
      default:
        return "bg-gray-500/10 text-gray-700 border-gray-200";
    }
  };

  /**
   * Get status icon based on agent status
   */
  const getStatusIcon = (status: Agent["status"]) => {
    switch (status) {
      case "active":
        return <Power className="w-4 h-4" />;
      case "error":
        return <AlertCircle className="w-4 h-4" />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                AI Agents Management
              </h1>
              <p className="text-foreground/60 mt-1">
                Create and manage intelligent agents for data processing
              </p>
            </div>
            <Button onClick={() => navigate("/dashboard")} variant="outline">
              Back to Dashboard
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Action Bar */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-sm text-foreground/60">
              Total Agents: {mockAgents.length}
            </p>
          </div>
          <Button className="gap-2">
            <Plus className="w-4 h-4" />
            Create New Agent
          </Button>
        </div>

        {/* Agents List */}
        <div className="space-y-4">
          {mockAgents.map((agent) => (
            <Card key={agent.id} className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-foreground">
                      {agent.name}
                    </h3>
                    <div
                      className={`flex items-center gap-1 px-3 py-1 rounded-full border text-xs font-medium ${getStatusColor(
                        agent.status
                      )}`}
                    >
                      {getStatusIcon(agent.status)}
                      <span className="capitalize">{agent.status}</span>
                    </div>
                  </div>
                  <p className="text-sm text-foreground/60 mb-3">
                    {agent.description}
                  </p>
                  <div className="flex items-center gap-6 text-xs text-foreground/50">
                    <div>
                      <span className="font-medium">Type:</span> {agent.type}
                    </div>
                    <div>
                      <span className="font-medium">Last Updated:</span>{" "}
                      {agent.lastUpdated}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-foreground/60 hover:text-foreground"
                  >
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-foreground/60 hover:text-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {mockAgents.length === 0 && (
          <Card className="p-12 text-center">
            <AlertCircle className="w-12 h-12 text-foreground/20 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              No Agents Found
            </h3>
            <p className="text-foreground/60 mb-6">
              Create your first agent to get started
            </p>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Create First Agent
            </Button>
          </Card>
        )}
      </main>
    </div>
  );
}
