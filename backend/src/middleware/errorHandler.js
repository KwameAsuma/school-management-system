import { config } from "../config/environment.js";

export const errorHandler = (err, req, res, next) => {
  // Log error
  if (config.NODE_ENV === "development") {
    console.error("❌ Error:", err);
    console.error("Stack:", err.stack);
  } else {
    console.error("❌ Error:", err.message);
  }

  // Sequelize validation errors
  if (err.name === "SequelizeValidationError") {
    const messages = err.errors.map((e) => `${e.path}: ${e.message}`);
    return res.status(400).json({
      message: "Validation error",
      errors: messages,
    });
  }

  // Sequelize unique constraint errors
  if (err.name === "SequelizeUniqueConstraintError") {
    const field = err.errors[0].path;
    return res.status(400).json({
      message: `${field} already exists`,
    });
  }

  // JWT errors
  if (err.name === "JsonWebTokenError" || err.name === "TokenExpiredError") {
    return res.status(401).json({ message: "Invalid token" });
  }

  // Default error
  return res.status(err.status || 500).json({
    message:
      config.NODE_ENV === "production" ? "Something went wrong" : err.message,
  });
};
