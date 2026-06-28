import dotenv from "dotenv";

dotenv.config();

const requiredVariables = [
  "DB_HOST",
  "DB_PORT",
  "DB_NAME",
  "DB_USER",
  "DB_PASSWORD",
  "JWT_SECRET",
  "PORT",
];

// Validate all required variables exist
const missingVariables = requiredVariables.filter(
  (variable) => !process.env[variable],
);

if (missingVariables.length > 0) {
  console.error("\n❌ Missing required environment variables:");
  missingVariables.forEach((variable) => {
    console.error(`   - ${variable}`);
  });
  console.error(
    "\nPlease set these variables in your .env file and try again.\n",
  );
  process.exit(1);
}

// Validate JWT_SECRET is at least 32 characters
if (process.env.JWT_SECRET.length < 32) {
  console.error("\n❌ JWT_SECRET must be at least 32 characters long!\n");
  console.error(
    "Generate a new one using: node -e \"console.log(require('crypto').randomBytes(64).toString('hex'))\"\n",
  );
  process.exit(1);
}

export const config = {
  NODE_ENV: process.env.NODE_ENV || "development",
  PORT: parseInt(process.env.PORT, 10) || 3001,

  // Database
  DB_HOST: process.env.DB_HOST,
  DB_PORT: parseInt(process.env.DB_PORT, 10),
  DB_NAME: process.env.DB_NAME,
  DB_USER: process.env.DB_USER,
  DB_PASSWORD: process.env.DB_PASSWORD,

  // JWT
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "7d",

  // Security
  BCRYPT_ROUNDS: parseInt(process.env.BCRYPT_ROUNDS, 10) || 12,
  CORS_ORIGINS: process.env.CORS_ORIGINS
    ? process.env.CORS_ORIGINS.split(",").map((origin) => origin.trim())
    : ["http://localhost:3002", "http://localhost:3003"],

  // AI Configuration
  ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY,
  AI_MODEL: process.env.AI_MODEL || "claude-sonnet-4-20250514",
  ADMIN_AI_NAME: process.env.ADMIN_AI_NAME || "Admin Assistant",
  PARENT_AI_NAME: process.env.PARENT_AI_NAME || "Parent Assistant",

  // School
  SCHOOL_NAME: process.env.SCHOOL_NAME || "School Name",
};
