/**
 * ==============================================================================
 * Author: Mohab Emad Ibrbaim Hassan
 * Contact: 01061525548 (WhatsApp)
 * Email: mohab.emad3377@gmail.com
 * Project: DataPulse 7.0 Sentient Nexus Global Edition
 * Last Updated: 2025-12-05
 * ==============================================================================
 * 
 * tRPC Router Definition
 * Defines all tRPC procedures for the DataPulse application
 */

import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";

/**
 * Main Application Router
 * Combines all feature routers and core system routers
 */
export const appRouter = router({
  system: systemRouter,
  
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  agents: router({
    list: protectedProcedure.query(({ ctx }) => {
      return {
        agents: [
          {
            id: "1",
            name: "Data Collector Agent",
            status: "active",
            type: "Data Collection",
            lastUpdated: new Date(),
          },
          {
            id: "2",
            name: "Analytics Agent",
            status: "active",
            type: "Analytics",
            lastUpdated: new Date(),
          },
        ],
      };
    }),
  }),

  dataSources: router({
    list: protectedProcedure.query(({ ctx }) => {
      return {
        dataSources: [
          {
            id: "1",
            name: "Database Source",
            type: "MySQL",
            isActive: true,
            lastSyncAt: new Date(),
          },
        ],
      };
    }),
  }),

  analytics: router({
    getDashboardMetrics: protectedProcedure.query(({ ctx }) => {
      return {
        activeAgents: 12,
        dataSources: 8,
        totalUsers: 45,
        growthRate: 24,
      };
    }),

    getActivityFeed: protectedProcedure.query(({ ctx }) => {
      return {
        activities: [
          {
            id: "1",
            type: "agent_started",
            description: "Agent 1 started",
            timestamp: new Date(),
          },
          {
            id: "2",
            type: "data_sync",
            description: "Data sync completed",
            timestamp: new Date(),
          },
        ],
      };
    }),
  }),
});

export type AppRouter = typeof appRouter;
