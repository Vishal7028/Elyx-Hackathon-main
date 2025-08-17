import type { Express } from "express";
import { createServer, type Server } from "http";

export async function registerRoutes(app: Express): Promise<Server> {
  // No API routes needed - this is a client-side only health journey app
  // All data is loaded directly from the attached JSON file

  const httpServer = createServer(app);

  return httpServer;
}
