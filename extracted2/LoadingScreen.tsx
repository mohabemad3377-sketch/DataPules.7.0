/**
 * ==============================================================================
 * Author: Mohab Emad Ibrhaim Hassan
 * Contact: 01061525548 (WhatsApp)
 * Email: mohab.emad3377@gmail.com
 * Project: DataPulse 7.0 Sentient Nexus Global Edition
 * Last Updated: 2025-12-11
 * ==============================================================================
 * 
 * Loading Screen Component
 * Professional loading screen with animations and progress indicators
 */

import { Loader2, BarChart3 } from "lucide-react";

interface LoadingScreenProps {
  message?: string;
  progress?: number;
  showLogo?: boolean;
}

/**
 * LoadingScreen Component
 * Displays a professional loading screen with animations
 * 
 * @param message - Custom loading message
 * @param progress - Progress percentage (0-100)
 * @param showLogo - Whether to show the DataPulse logo
 */
export function LoadingScreen({
  message = "Loading DataPulse...",
  progress,
  showLogo = true,
}: LoadingScreenProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-background via-background to-primary/5">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* Logo */}
        {showLogo && (
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-primary/10 rounded-lg">
              <BarChart3 className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">DataPulse</h1>
              <p className="text-xs text-foreground/60">v7.0 Sentient Nexus</p>
            </div>
          </div>
        )}

        {/* Spinner */}
        <div className="relative w-16 h-16">
          <Loader2 className="w-16 h-16 text-primary animate-spin" />
          <div className="absolute inset-0 rounded-full border-4 border-primary/20" />
        </div>

        {/* Message */}
        <div className="text-center">
          <p className="text-lg font-medium text-foreground">{message}</p>
          <p className="text-sm text-foreground/60 mt-2">
            Please wait while we verify your credentials...
          </p>
        </div>

        {/* Progress Bar */}
        {progress !== undefined && (
          <div className="w-64 h-1 bg-border rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-primary/60 transition-all duration-300"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
        )}

        {/* Loading dots animation */}
        <div className="flex gap-2 mt-4">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 bg-primary rounded-full animate-bounce"
              style={{
                animationDelay: `${i * 0.15}s`,
              }}
            />
          ))}
        </div>

        {/* Footer text */}
        <p className="text-xs text-foreground/40 mt-8 text-center max-w-xs">
          DataPulse 7.0 Sentient Nexus Global Edition<br />
          Securing your data with military-grade encryption
        </p>
      </div>
    </div>
  );
}

/**
 * Skeleton Loading Component
 * Shows a skeleton loader while data is being fetched
 */
export function SkeletonLoader() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <div key={i} className="space-y-2">
          <div className="h-4 bg-border rounded animate-pulse" />
          <div className="h-4 bg-border rounded animate-pulse w-5/6" />
        </div>
      ))}
    </div>
  );
}

/**
 * Page Loading Skeleton
 * Shows a skeleton for full page loading
 */
export function PageLoadingSkeleton() {
  return (
    <div className="min-h-screen bg-background p-4">
      {/* Header skeleton */}
      <div className="mb-8">
        <div className="h-8 bg-border rounded w-1/4 animate-pulse mb-4" />
        <div className="h-4 bg-border rounded w-1/2 animate-pulse" />
      </div>

      {/* Content skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-card p-4 rounded-lg">
            <div className="h-4 bg-border rounded w-3/4 animate-pulse mb-4" />
            <div className="h-12 bg-border rounded animate-pulse mb-4" />
            <div className="h-4 bg-border rounded w-1/2 animate-pulse" />
          </div>
        ))}
      </div>

      {/* Table skeleton */}
      <div className="bg-card p-4 rounded-lg">
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex gap-4">
              <div className="h-4 bg-border rounded flex-1 animate-pulse" />
              <div className="h-4 bg-border rounded flex-1 animate-pulse" />
              <div className="h-4 bg-border rounded flex-1 animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default LoadingScreen;
