import mysql from "mysql2/promise";
import dotenv from "dotenv";
import fs from "node:fs";
import path from "node:path";

dotenv.config();

const caPath = path.resolve("certs/ca.pem");

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT) || 3306,

  ssl: {
    ca: fs.readFileSync(caPath),
  },

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export default db;
