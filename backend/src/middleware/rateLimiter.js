import rateLimit from "express-rate-limit";

// Development-friendly limits: high enough to not interfere with testing
// Production: much stricter for security
const isDevelopment = process.env.NODE_ENV !== "production";

export const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: isDevelopment ? 10000 : 100, // Dev: 10k/15min, Prod: 100/15min
  message: "Too many requests from this IP",
  standardHeaders: true,
  legacyHeaders: false,
});

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: isDevelopment ? 1000 : 5, // Dev: 1k failed attempts, Prod: 5
  message: "Too many login attempts, please try again later",
  skipSuccessfulRequests: true,
});

export const aiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: isDevelopment ? 500 : 20, // Dev: 500/15min, Prod: 20/15min
  message: "Too many AI requests, please try again later",
});
