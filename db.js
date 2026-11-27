// =====================================================================
// db.js : the "phone line" between my Express server and MySQL 📞
// Any file that needs the database just does: const db = require("./db");
// =====================================================================

// mysql2 = the package that knows how to talk to MySQL from Node.js
// "/promise" = the version that works with async/await (cleaner code, no callbacks)
const mysql = require("mysql2/promise");

// createPool = instead of opening ONE connection, it keeps a small group of
// connections ready to use. Like having a few phone lines instead of one,
// so many customers can use the shop at the same time 📞📞📞
const pool = mysql.createPool({
  // the values come from the .env file (process.env = "read the secret settings")
  // so my password is NEVER written inside the code
  host: process.env.DB_HOST,         // where MySQL lives (127.0.0.1 = my own Mac)
  port: process.env.DB_PORT,         // the "door" MySQL listens on (3306)
  user: process.env.DB_USER,         // the MySQL user
  password: process.env.DB_PASSWORD, // the MySQL password (secret!)
  database: process.env.DB_NAME,     // our shop's database: bubblegum_shop
  waitForConnections: true,          // if all lines are busy, wait instead of failing
  connectionLimit: 10                // maximum 10 lines open at the same time
});

// export the pool so server.js (and other files) can use it
module.exports = pool;
