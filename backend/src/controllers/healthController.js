import { sequelize } from "../models/index.js";

// GET /api/health
export const health = async (req, res, next) => {
  try {
    await sequelize.authenticate();

    return res.status(200).json({
      status: "ok",
      timestamp: new Date().toISOString(),
      database: "connected",
    });
  } catch (error) {
    return res.status(503).json({
      status: "error",
      timestamp: new Date().toISOString(),
      database: "disconnected",
    });
  }
};
