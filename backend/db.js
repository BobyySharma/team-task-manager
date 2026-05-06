// backend/db.js
const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

// test connection
pool.query("SELECT 1")
  .then(() => console.log("DB Connected"))
  .catch(err => console.log("DB Error:", err));

module.exports = pool;