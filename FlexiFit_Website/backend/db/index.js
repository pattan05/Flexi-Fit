const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config();

// Initialize PostgreSQL Connection Pool using environment variables
const pool = new Pool({
  host: process.env.PG_HOST || 'localhost',
  user: process.env.PG_USER || 'postgres',
  password: process.env.PG_PASSWORD || 'postgres',
  database: process.env.PG_DATABASE || 'flexifit',
  port: parseInt(process.env.PG_PORT || '5432', 10),
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

pool.on('connect', () => {
  console.log('🐘 PostgreSQL Database pool connected successfully');
});

pool.on('error', (err) => {
  console.error('❌ Unexpected error on idle PostgreSQL client:', err);
});

/**
 * Auto-initialize database tables on server start if schema exists
 */
const initPgDatabase = async () => {
  try {
    const schemaPath = path.join(__dirname, 'schema.sql');
    if (fs.existsSync(schemaPath)) {
      const sql = fs.readFileSync(schemaPath, 'utf8');
      await pool.query(sql);
      console.log('✅ PostgreSQL Schema (subscriptions & payments) initialized.');
    }
  } catch (err) {
    console.warn('⚠️ Warning: PostgreSQL table auto-creation skipped or failed:', err.message);
  }
};

module.exports = {
  pool,
  query: (text, params) => pool.query(text, params),
  initPgDatabase,
};
