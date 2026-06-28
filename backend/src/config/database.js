import { Sequelize } from "sequelize";
import { config } from "./environment.js";

const sequelize = new Sequelize({
  database: config.DB_NAME,
  username: config.DB_USER,
  password: config.DB_PASSWORD,
  host: config.DB_HOST,
  port: config.DB_PORT,
  dialect: "postgres",
  pool: {
    max: 10,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
  logging: config.NODE_ENV === "production" ? false : console.log,
});

export default sequelize;
