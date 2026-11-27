// =====================================================================
// server.js : the "shopkeeper" of Bubblegum Princess 🧑‍🍳
// It receives requests from the browser, talks to the database,
// and sends answers back. Start it with:  npm start  (or npm run dev)
// =====================================================================

// 1) load the secret settings from the .env file into process.env
//    (this MUST be the first line, so db.js can read them)
require("dotenv").config({ quiet: true }); // quiet = don't print an extra log line

// 2) bring in the tools we need
const express = require("express"); // the framework that makes building a server easy
const path = require("path");       // built into Node: builds folder paths that work on any computer
const db = require("./db");         // our connection to MySQL (see db.js)

// 3) create the app (our shop) and choose the port (the "door number")
const app = express();
const PORT = process.env.PORT || 3000; // use the .env PORT, or 3000 if there isn't one

// ---------------------------------------------------------------------
// MIDDLEWARE = steps every request passes through before reaching a route
// (like the shop's entrance: everybody walks through it first)
// ---------------------------------------------------------------------

// read JSON sent by the browser (we'll need it for register/login forms)
app.use(express.json());

// serve everything inside /public (HTML, CSS, JS, images) as it is
// so http://localhost:3000/closet.html opens public/closet.html
app.use(express.static(path.join(__dirname, "public")));

// ---------------------------------------------------------------------
// ROUTES = the "menu" of things the server knows how to answer
// ---------------------------------------------------------------------

// GET /api/health : a tiny test route to check the server AND the database are alive
// async = this function will wait (await) for the database to answer
app.get("/api/health", async (req, res) => {
  try {
    // ask MySQL a very simple question: how many products are there?
    const [rows] = await db.query("SELECT COUNT(*) AS total FROM products");
    // send the answer back to the browser as JSON
    res.json({ server: "ok", database: "connected", products: rows[0].total });
  } catch (error) {
    // if the database is off or the password is wrong, we land here
    console.error("Database error:", error.message);
    // 500 = "Internal Server Error" (something went wrong on OUR side)
    res.status(500).json({ server: "ok", database: "NOT connected", error: error.message });
  }
});

// GET /api/products : sends the list of ALL products to the browser
// the closet page (products.js) calls this with fetch() and builds the cards
app.get("/api/products", async (req, res) => {
  try {
    // SELECT = read rows. I list the columns I need instead of using *,
    // so I only send what the page uses. ORDER BY id = same order every time.
    const [products] = await db.query(
      "SELECT id, name, description, price, image, size, item_condition FROM products ORDER BY id"
    );
    // res.json = send the array back as JSON (text the browser's JavaScript understands)
    res.json(products);
  } catch (error) {
    console.error("Error loading products:", error.message);
    // 500 = something went wrong on the server side (e.g. the database is off)
    res.status(500).json({ message: "Sorry, we couldn't load the products right now." });
  }
});

// ---------------------------------------------------------------------
// START the server: open the door and wait for customers 🚪
// ---------------------------------------------------------------------
app.listen(PORT, () => {
  console.log(`💖 Bubblegum Princess is running at http://localhost:${PORT}`);
});
