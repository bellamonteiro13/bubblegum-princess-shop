# Bubblegum Princess - Full Stack E-Commerce Website

CA2 for Web Development (H.Dip. in Computing, CCT College Dublin, Feb 2026 cohort).
Student: Isabella Monteiro.

Bubblegum Princess is a second-hand (thrift) clothes shop for students who love
90s and 2000s fashion. The idea, colours and retro "computer window" design come
from my CA1 website, inspired by Cher's wardrobe in *Clueless*. In CA2 the static
site became a full stack web application with a Node.js / Express server and a
MySQL database.

## Features

- **Register** with Full Name, Email, Password and Repeat Password.
  Passwords are stored as a **bcrypt hash**, never as plain text.
- **Login / Logout**, with "Hi, Name!" shown in the menu when logged in.
- **Product catalogue**: 7 products (name, image, description, price, size,
  condition) loaded **from MySQL** through the API.
- **Shopping basket** saved in the browser's **localStorage**: add, remove,
  total price and a "Basket (N)" counter on every page. Each pre-loved piece is
  one-of-a-kind, so it can only be added once.
- **Checkout** (simulated, no real payment): shows the items and total, saves
  the order in MySQL and displays a confirmation message.
- **Form validation** in the browser **and** on the server, with clear errors
  (red borders, a summary box, and pop-up alerts on the contact form).
- **Responsive design**: 3 columns on desktop, 2 on tablets, 1 on phones.

## Technologies

| Part | Technology |
|---|---|
| Frontend | HTML5, CSS3 (Grid, Flexbox, media queries), JavaScript (fetch, localStorage) |
| Backend | Node.js, Express 5 |
| Database | MySQL 8.0 running in Docker (Docker Compose) |
| Packages | `express`, `mysql2`, `bcrypt`, `dotenv` |

## How to run the project

### 1. What you need installed

- [Node.js](https://nodejs.org/) (I used version 26)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (it runs the MySQL database)

### 2. Install the packages

Open a terminal in this folder and run:

```bash
npm install
```

### 3. Create the `.env` file (database settings)

Copy `.env.example`, rename the copy to `.env`, and choose a password in
`DB_PASSWORD`. The `.env` file is not on GitHub because it holds the password.

```bash
cp .env.example .env
```

### 4. Start the database

Open Docker Desktop first, then run:

```bash
docker compose up -d
```

The first time, MySQL automatically runs `database/schema.sql` (creates the
tables) and `database/seed.sql` (inserts the 7 products). Wait about 20 seconds
until `docker ps` shows `bubblegum_db` as `(healthy)`.

### 5. Start the website

```bash
npm start
```

Then open **http://localhost:3000** in the browser.

To check that the server and the database are connected, open
http://localhost:3000/api/health. It should show `"database":"connected"`.

### Useful commands

| Command | What it does |
|---|---|
| `npm start` | Starts the server |
| `npm run dev` | Starts the server and restarts it every time a file is saved |
| `npm run reset-db` | **For testing only:** deletes ALL users and orders, and puts the 7 products back |
| `docker compose down` | Stops the database (the data is kept) |

## Project structure

```
CA2_WebDevelopment/
├── server.js              Express server: serves the pages and the API routes
├── db.js                  MySQL connection pool (reads the settings from .env)
├── docker-compose.yml     MySQL 8.0 database in Docker
├── .env.example           Template for the .env file
├── database/
│   ├── schema.sql         Creates the database and the 4 tables
│   └── seed.sql           Inserts the 7 products
├── scripts/
│   └── reset-db.js        Resets the database for testing
└── public/                Everything the browser sees
    ├── index.html, closet.html, about.html, contact.html
    ├── register.html, login.html, basket.html, checkout.html
    ├── style.css
    ├── auth.js            Login state and the menu (runs on every page)
    ├── basket.js          Basket helpers using localStorage (runs on every page)
    ├── products.js        Loads the products from the API and builds the cards
    ├── register.js, login.js, basket-page.js, checkout.js, script.js (contact form)
    └── images/
```

## API routes

| Method | Route | What it does |
|---|---|---|
| GET | `/api/health` | Checks the server and the database connection |
| GET | `/api/products` | Returns all the products from MySQL as JSON |
| POST | `/api/register` | Validates the form, hashes the password and creates a user |
| POST | `/api/login` | Checks the email and password with `bcrypt.compare` |
| POST | `/api/orders` | Saves an order and its items, calculating the total on the server |

Status codes used: `200` OK, `201` Created, `400` invalid data,
`401` wrong email or password, `409` email already registered, `500` server error.

## Database

Database `bubblegum_shop` with 4 tables:

| Table | What it stores |
|---|---|
| `users` | id, name, email (unique), password (bcrypt hash), created_at |
| `products` | id, name, description, price, image path, size, item_condition |
| `orders` | id, user_id (foreign key to users), total, created_at |
| `order_items` | id, order_id (foreign key to orders), product_id (foreign key to products), price on the day |

## Design decisions

- **Colours and style:** the pastel pink, cream and plum palette with retro
  computer windows tells the 90s/2000s story of the brand. Every text colour
  was checked against the WCAG contrast guidelines and passes level AA
  (for example plum on cream is 13.6:1, where the minimum is 4.5:1).
- **Validate twice:** the browser checks the forms for a fast, friendly
  experience, and the server checks again, because the browser can be skipped.
- **Security:** passwords are hashed with bcrypt, SQL queries use `?`
  placeholders (protection against SQL injection), the database password is in
  `.env` (not in the code or on GitHub), and the login error never says whether
  the email or the password was wrong.
- **Basket in localStorage:** simple, fast and works before logging in. The
  server never trusts prices from the browser: at checkout it reads the real
  prices from MySQL and saves the order inside a transaction.

## Known limitations

- The logged-in user is remembered in localStorage. A real shop would use
  server sessions or tokens.
- The basket lives in one browser only (it does not follow the user to another device).
- The contact form validates the message but does not send it anywhere.
- No real payment, as the brief says.

## References

<!-- TODO (Isabella): add the Harvard references for the product photos and any
     tutorials or documentation used, e.g.:
     Author/Website (Year) Title. Available at: URL (Accessed: date). -->
