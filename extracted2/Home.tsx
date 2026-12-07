/**
 * ==============================================================================
 * Author: Mohab Emad Ibrhaim Hassan
 * Contact: 01061525548 (WhatsApp)
 * Email: mohab.emad3377@gmail.com
 * Project: DataPulse 7.0 Sentient Nexus Global Edition
 * Last Updated: 2025-12-05
 * ==============================================================================
 * 
 * Home Page / Landing Page
 * Main landing page for DataPulse 7.0 application.
 * Displays overview, features, and call-to-action for authentication.
 */

import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Loader2, BarChart3, Zap, Shield, Users } from "lucide-react";
import { getLoginUrl } from "@/const";
import { useLocation } from "wouter";
import { useEffect } from "react";

/**
 * Home Component
 * Landing page displaying DataPulse features and authentication options.
 */
export default function Home() {
  const { user, loading, isAuthenticated } = useAuth();
  const [, navigate] = useLocation();

  // Redirect to dashboard if already authenticated
  useEffect(() => {
    if (isAuthenticated && user) {
      navigate("/dashboard");
    }
  }, [isAuthenticated, user, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="animate-spin w-8 h-8 text-primary" />
      </div>
    );
  }

  // If authenticated, don't render the landing page
  if (isAuthenticated && user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-primary" />
            <span className="text-xl font-bold text-foreground">DataPulse</span>
          </div>
          <Button onClick={() => (window.location.href = getLoginUrl())}>
            Sign In
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-foreground mb-6">
            DataPulse 7.0<br />
            <span className="text-primary">Sentient Nexus Global Edition</span>
          </h1>
          <p className="text-xl text-foreground/60 mb-8">
            Advanced AI-powered data analytics platform for real-time insights and intelligent automation.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Button
              size="lg"
              onClick={() => (window.location.href = getLoginUrl())}
            >
              Get Started
            </Button>
            <Button size="lg" variant="outline">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-foreground text-center mb-12">
          Powerful Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Feature 1 */}
          <Card className="p-6">
            <BarChart3 className="w-10 h-10 text-primary mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Real-time Analytics
            </h3>
            <p className="text-sm text-foreground/60">
              Monitor and analyze data streams in real-time with advanced visualization.
            </p>
          </Card>

          {/* Feature 2 */}
          <Card className="p-6">
            <Zap className="w-10 h-10 text-primary mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              AI Agents
            </h3>
            <p className="text-sm text-foreground/60">
              Deploy intelligent agents for automated data processing and insights.
            </p>
          </Card>

          {/* Feature 3 */}
          <Card className="p-6">
            <Shield className="w-10 h-10 text-primary mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Enterprise Security
            </h3>
            <p className="text-sm text-foreground/60">
              Bank-grade security with OAuth authentication and role-based access control.
            </p>
          </Card>

          {/* Feature 4 */}
          <Card className="p-6">
            <Users className="w-10 h-10 text-primary mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Team Collaboration
            </h3>
            <p className="text-sm text-foreground/60">
              Work together seamlessly with role-based permissions and shared dashboards.
            </p>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <Card className="p-12 bg-primary/5 border-primary/20">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Ready to Transform Your Data?
            </h2>
            <p className="text-lg text-foreground/60 mb-8">
              Join thousands of organizations using DataPulse for intelligent data analytics.
            </p>
            <Button
              size="lg"
              onClick={() => (window.location.href = getLoginUrl())}
            >
              Start Free Trial
            </Button>
          </div>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-sm text-foreground/60">
            <p>
              DataPulse 7.0 Sentient Nexus Global Edition<br />
              Author: Mohab Emad Ibrhaim Hassan<br />
              Contact: 01061525548 (WhatsApp) | mohab.emad3377@gmail.com
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
