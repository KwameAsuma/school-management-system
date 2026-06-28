import express from "express";
import { requireAuth } from "../middleware/auth.js";
import { aiLimiter } from "../middleware/rateLimiter.js";

const router = express.Router();

// POST /api/ai/chat
// Placeholder route for AI integration
router.post("/chat", requireAuth, aiLimiter, (req, res) => {
  res.status(200).json({
    response: "AI integration coming soon",
    toolsUsed: [],
  });
});

export default router;
