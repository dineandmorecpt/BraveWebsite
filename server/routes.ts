import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Instagram feed endpoint
  app.get("/api/instagram-feed", async (req, res) => {
    try {
      // For now, return mock data structure that represents real Instagram posts
      // In production, this would use Instagram Basic Display API with proper access token
      // Using authentic BRAVE images from the project assets
      const mockInstagramPosts = [
        {
          id: "1",
          media_url: "/attached_assets/Radical Meet Ups_1754040705530.JPG",
          permalink: "https://www.instagram.com/brave_rockgirl/",
          caption: "Our girls learning new skills at today's Radical Meet-Up! Building leadership and confidence together. 💪 #BRAVEGirls #Leadership #Empowerment",
          media_type: "IMAGE",
          timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() // 2 days ago
        },
        {
          id: "2", 
          media_url: "/attached_assets/Microadventure-2_1754045378810.jpg",
          permalink: "https://www.instagram.com/brave_rockgirl/",
          caption: "Microadventure day! Our girls are exploring new opportunities and building confidence through outdoor experiences. 🌊 #Microadventures #BRAVEFoundation",
          media_type: "IMAGE",
          timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString() // 4 days ago
        },
        {
          id: "3",
          media_url: "/attached_assets/Wellness Pop Up_1754058425585.HEIC",
          permalink: "https://www.instagram.com/brave_rockgirl/",
          caption: "Wellness Pop-Up session creating safe spaces for mental health support in our community. Self-care and sisterhood. ❤️ #MentalHealthMatters #BRAVE",
          media_type: "IMAGE",
          timestamp: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString() // 6 days ago
        }
      ];

      res.json({ data: mockInstagramPosts });
    } catch (error: any) {
      res.status(500).json({ 
        error: "Failed to fetch Instagram posts",
        message: error.message 
      });
    }
  });
  // put application routes here
  // prefix all routes with /api

  // use storage to perform CRUD operations on the storage interface
  // e.g. storage.insertUser(user) or storage.getUserByUsername(username)

  const httpServer = createServer(app);

  return httpServer;
}
