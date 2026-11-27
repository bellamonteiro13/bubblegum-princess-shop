// =====================================================================
// reset-db.js : puts the database back to the START, for testing 🔄
// - deletes ALL users (so I can register the same email again)
// - re-runs database/seed.sql (the 7 products go back to how they were)
//
// Run it with:  npm run reset-db
// ⚠️ Only for testing! It really deletes every account in the users table.
// =====================================================================

// load DB_HOST, DB_PASSWORD... from .env (same settings as the server)
require("dotenv").config({ quiet: true });

const fs = require("fs");         // built into Node: reads files from the computer
const path = require("path");     // built into Node: builds file paths
const mysql = require("mysql2/promise");

async function resetDatabase() {
  // a single connection (not a pool) because this script runs once and stops.
  // multipleStatements: true = allow running a whole .sql file (many commands) at once.
  // (I only turn this on HERE, never in the server, because it would make
  //  SQL injection more dangerous on a real website)
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    multipleStatements: true
  });

  try {
    // 1) empty the users table (TRUNCATE = delete every row + restart the id at 1)
    await connection.query("TRUNCATE TABLE users");
    console.log("🧹 users table emptied");

    // 2) read seed.sql as text and run it (it empties products and inserts the 7 again)
    const seedFile = path.join(__dirname, "..", "database", "seed.sql");
    const seedSql = fs.readFileSync(seedFile, "utf8");
    await connection.query(seedSql);
    console.log("🌱 products re-seeded from database/seed.sql");

    console.log("✅ Database reset! You can test again 💖");
  } catch (error) {
    console.error("❌ Reset failed:", error.message);
    console.error("   Is Docker open and bubblegum_db running? (docker ps)");
    process.exitCode = 1; // tell the terminal it failed
  } finally {
    // finally = runs whether it worked or not: always hang up the phone 📞
    await connection.end();
  }
}

resetDatabase();
