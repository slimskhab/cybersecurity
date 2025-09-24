const { Pool } = require("pg");
const dotenv = require("dotenv");

dotenv.config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || undefined,
  host: process.env.PGHOST || "localhost",
  port: Number(process.env.PGPORT || 5432),
  user: process.env.PGUSER || "postgres",
  password: process.env.PGPASSWORD || "postgres",
  database: process.env.PGDATABASE || "cybersecurity",
});

async function migrate() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS ingredients (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS models (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT,
      puht NUMERIC,
      range TEXT,
      ingredients JSONB,
      weights JSONB
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS processes (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT,
      model_id INTEGER REFERENCES models(id) ON DELETE SET NULL,
      steps JSONB,
      tests JSONB
    );
  `);
}

module.exports = { pool, migrate };
