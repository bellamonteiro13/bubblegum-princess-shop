// =====================================================================
// server.js : the "shopkeeper" of Bubblegum Princess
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
const bcrypt = require("bcrypt");   // turns passwords into a secret hash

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
// REGISTER
// ---------------------------------------------------------------------

// the same "stencils" (regex) the browser uses, so the rules match on both sides
// \p{L} = any letter in any language (so names like "Inês" or "João" work too)
const NAME_PATTERN = /^[\p{L} '-]{2,100}$/u;
// something@something.something, with no spaces
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

// POST /api/register : creates a new account
// POST (not GET) because we are SENDING new data to the server
app.post("/api/register", async (req, res) => {
  // req.body = the JSON the register form sent (express.json() unpacked it for us)
  // "|| {}" protects us if someone sends nothing at all
  const { fullName, email, password, repeatPassword } = req.body || {};

  // 1) VALIDATE AGAIN ON THE SERVER
  // the browser already checked, but anyone can skip the browser and send
  // data straight to this route, so the server must never trust it blindly
  const cleanName = String(fullName || "").trim();
  const cleanEmail = String(email || "").trim().toLowerCase(); // "Bella@Mail.com" = "bella@mail.com"
  const errors = {}; // we collect every problem here, one per field

  if (!NAME_PATTERN.test(cleanName)) {
    errors.fullName = "Please enter your full name (letters only, at least 2).";
  }
  if (!EMAIL_PATTERN.test(cleanEmail)) {
    errors.email = "Please enter a valid email, like name@example.com.";
  }
  if (typeof password !== "string" || password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `Your password needs at least ${MIN_PASSWORD_LENGTH} characters.`;
  }
  if (password !== repeatPassword) {
    errors.repeatPassword = "The passwords don't match.";
  }

  // Object.keys(errors).length = how many problems we found
  if (Object.keys(errors).length > 0) {
    // 400 = "Bad Request": the data the customer sent is not OK
    return res.status(400).json({ message: "Please fix the highlighted fields.", errors });
  }

  try {
    // 2) is this email already registered?
    // the "?" is a PLACEHOLDER: mysql2 puts the email in safely,
    // so nobody can sneak SQL commands inside it (protects against SQL injection)
    const [existing] = await db.query("SELECT id FROM users WHERE email = ?", [cleanEmail]);
    if (existing.length > 0) {
      // 409 = "Conflict": this email already exists
      return res.status(409).json({
        message: "This email is already registered. Try logging in!",
        errors: { email: "This email is already registered." }
      });
    }

    // 3) HASH the password (never save the real password!)
    // 10 = "salt rounds": how many times bcrypt mixes it. More = safer but slower.
    const passwordHash = await bcrypt.hash(password, 10);

    // 4) INSERT the new user (only the HASH goes into the database)
    await db.query(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [cleanName, cleanEmail, passwordHash]
    );

    // 201 = "Created": a new thing (the account) was created
    res.status(201).json({ message: `Welcome, ${cleanName}! Your account was created. 💖` });
  } catch (error) {
    console.error("Register error:", error.message);
    res.status(500).json({ message: "Sorry, something went wrong. Please try again later." });
  }
});

// ---------------------------------------------------------------------
// LOGIN
// ---------------------------------------------------------------------

// POST /api/login : checks the email + password and says if they are correct
app.post("/api/login", async (req, res) => {
  const { email, password } = req.body || {};
  const cleanEmail = String(email || "").trim().toLowerCase();

  // 1) validate on the server: both boxes must be filled in
  const errors = {};
  if (!EMAIL_PATTERN.test(cleanEmail)) {
    errors.email = "Please enter a valid email.";
  }
  if (typeof password !== "string" || password === "") {
    errors.password = "Please enter your password.";
  }
  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ message: "Please fix the highlighted fields.", errors });
  }

  try {
    // 2) look for the user with this email (the ? keeps it safe from SQL injection)
    const [users] = await db.query(
      "SELECT id, name, email, password FROM users WHERE email = ?",
      [cleanEmail]
    );
    const user = users[0]; // undefined if no one has this email

    // 3) compare the typed password with the HASH saved in the database
    // bcrypt.compare hashes the typed password the same way and checks if they match
    // (we can never "un-hash" the saved one, so we compare hashes instead)
    const passwordIsCorrect = user ? await bcrypt.compare(password, user.password) : false;

    if (!passwordIsCorrect) {
      // 401 = "Unauthorized". The SAME message for "no such email" and "wrong password",
      // on purpose: so a stranger can't find out which emails have accounts
      return res.status(401).json({ message: "Email or password is incorrect." });
    }

    // 4) success! send back the user's info, but NEVER the password hash
    res.json({
      message: `Hi ${user.name}, welcome back!`,
      user: { id: user.id, name: user.name, email: user.email }
    });
  } catch (error) {
    console.error("Login error:", error.message);
    res.status(500).json({ message: "Sorry, something went wrong. Please try again later." });
  }
});

// ---------------------------------------------------------------------
// CHECKOUT (simulated: no real payment, as the brief says)
// ---------------------------------------------------------------------

// POST /api/orders : saves an order in the database and sends back a confirmation
// the browser sends: { userId: 1, productIds: [1, 4, 6] }
app.post("/api/orders", async (req, res) => {
  const { userId, productIds } = req.body || {};

  // 1) validate: we need a list with at least one product id (whole numbers only)
  const isValidList =
    Array.isArray(productIds) &&
    productIds.length > 0 &&
    productIds.every(function (id) { return Number.isInteger(id) && id > 0; });

  if (!isValidList) {
    return res.status(400).json({ message: "Your basket is empty or invalid." });
  }

  // new Set removes duplicates (each pre-loved piece is one-of-a-kind)
  const uniqueIds = [...new Set(productIds)];

  // getConnection = borrow ONE line from the pool, because a TRANSACTION
  // needs all its commands to go through the same connection
  let connection;
  try {
    connection = await db.getConnection();

    // 2) read the REAL prices from the database.
    // We never trust prices sent by the browser: anyone could edit localStorage
    // and make a €24 item cost €0.01. The server always calculates the total.
    // "IN (?)" + an array = mysql2 turns it into IN (1, 4, 6) safely
    const [products] = await connection.query(
      "SELECT id, price FROM products WHERE id IN (?)",
      [uniqueIds]
    );
    if (products.length !== uniqueIds.length) {
      return res.status(400).json({ message: "Some items in your basket are no longer available." });
    }
    const total = products.reduce(function (sum, product) {
      return sum + Number(product.price);
    }, 0);

    // 3) check the user really exists (or save the order without a user)
    let buyerId = null;
    if (Number.isInteger(userId)) {
      const [users] = await connection.query("SELECT id FROM users WHERE id = ?", [userId]);
      if (users.length > 0) {
        buyerId = userId;
      }
    }

    // 4) TRANSACTION = "all or nothing". We save the order AND its items together:
    // if anything fails in the middle, ROLLBACK undoes everything, so we never
    // end up with an order that has no items.
    await connection.beginTransaction();

    const [orderResult] = await connection.query(
      "INSERT INTO orders (user_id, total) VALUES (?, ?)",
      [buyerId, total]
    );
    const orderId = orderResult.insertId; // the new order number MySQL just created

    // one row per product: [[orderId, productId, price], [orderId, productId, price], ...]
    // "VALUES ?" + a list of lists = mysql2 inserts all the rows in one command
    const itemRows = products.map(function (product) {
      return [orderId, product.id, product.price];
    });
    await connection.query(
      "INSERT INTO order_items (order_id, product_id, price) VALUES ?",
      [itemRows]
    );

    await connection.commit(); // COMMIT = "save it all for real"

    // 201 = Created: the order exists now
    res.status(201).json({
      message: "Your order has been placed!",
      orderId: orderId,
      total: total
    });
  } catch (error) {
    // something failed: undo the half-finished order (if a transaction had started)
    if (connection) {
      await connection.rollback().catch(function () {});
    }
    console.error("Order error:", error.message);
    res.status(500).json({ message: "Sorry, we couldn't place your order. Please try again." });
  } finally {
    // always give the connection back to the pool
    if (connection) {
      connection.release();
    }
  }
});

// ---------------------------------------------------------------------
// START the server: open the door and wait for customers
// ---------------------------------------------------------------------
app.listen(PORT, () => {
  console.log(`Bubblegum Princess is running at http://localhost:${PORT}`);
});
