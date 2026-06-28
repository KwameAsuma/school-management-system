import { config } from "./src/config/environment.js";
import { sequelize } from "./src/models/index.js";
import app from "./src/app.js";

const startServer = async () => {
  try {
    // Test database connection
    await sequelize.authenticate();
    console.log("✅ Database connection successful");

    // Sync models (alter: true in development, false in production)
    if (config.NODE_ENV === "development") {
      await sequelize.sync({ alter: true });
      console.log("✅ Database models synced");
    } else {
      await sequelize.sync();
    }

    // Start listening
    app.listen(config.PORT, () => {
      console.log(`
╔════════════════════════════════════════════════════════╗
║  🏫 SCHOOL MANAGEMENT SYSTEM - BACKEND SERVER          ║
╠════════════════════════════════════════════════════════╣
║  Server running on http://localhost:${config.PORT}              ║
║  Environment: ${config.NODE_ENV}                               ║
║  Database: ${config.DB_HOST}:${config.DB_PORT}/${config.DB_NAME}     ║
╚════════════════════════════════════════════════════════╝
      `);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();
