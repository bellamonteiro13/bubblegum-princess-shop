# 🛍️ CA2 To-Do: Bubblegum Princess Online Shop

> **Deadline:** ~~Thu 27 Nov~~ → **Sun 29 Nov 2026** (Moodle) 🎉 · **Q&A:** 1 or 2 Dec 2026 (mandatory!)
> Tick a box by changing `[ ]` to `[x]`. 🎯 = a topic the lecturer may ask about in the Q&A.
> 💾 = good moment for a GitHub commit (we need at least 8–10).
> 📝 = a lesson from my CA1 feedback (CA1: 66 → 60 because it was late).
> **At the end of every session:** ✅ double-check this step against the brief and the CA1 lessons.

## 📝 Lessons from CA1 (what the lecturer asked for)
- [ ] **Hand in ON TIME**: I lost 6 marks for being late in CA1. Aim to submit by Sat 28 Nov / early Sun 29 Nov, not at the last minute.
- [ ] **Video max 6:00**: CA1 was too long. Use a script and a timer, aim for about 5:40.
- [x] **Layout and colours need improvement**: layout improved (responsive, aligned buttons, centred last row); colours kept on purpose and contrast proven (WCAG AA).
- [ ] **More comments in my JavaScript**: every function and route gets a clear "what + why" comment.
- [x] **Validation must be impossible to miss**: red border + error message + a summary/alert, validate on the server too, and SHOW a wrong input in the video.
- [x] Multimedia was good → keep the images and photos.

---

## Phase 0: Getting ready 🧰
- [x] Read the brief and understand the requirements
- [x] Bring the CA1 website into CA2 (`public/` folder) as our starting point
- [x] Choose the database → **MySQL** (the one we used in class) 🎯 *Why MySQL? What is a relational database?*
- [x] Install Node.js with Homebrew (`brew install node`) and check `node -v` / `npm -v` → Node v26.13.1, npm 11.20.0 ✅
- [x] MySQL server → reuse the class **Docker** container `cct_database` (MySQL 8.0, port 3306, from `~/dev/cct_database/docker-compose.yml`) ✅ started and working
- [x] Project's OWN `docker-compose.yml` (container `bubblegum_db`, MySQL 8.0, port **3306** — the class container `cct_database` is now stopped) that builds the tables + 7 products automatically from `database/` 🎯 *What does docker-compose do? What is docker-entrypoint-initdb.d?*
- [x] Open MySQL Workbench → "CCT Database" connection and check I can see the databases
- [ ] Remember: **open Docker Desktop** before running the project (the container restarts by itself) 🎯 *How do you start your database?*
- [x] Create the project with `npm init` and install Express (+ mysql2, dotenv) 🎯 *What is `package.json`? What is npm?*
- [x] Create a `.gitignore` (node_modules, .env, .DS_Store, .docx) + `git init` 🎯 *Why is .env not on GitHub?*
- [x] Create the GitHub repo + first commit pushed ✅ (github.com/bellamonteiro13/bubblegum-princess-shop)
- [x] Give `tahmed1986` access (Settings → Collaborators) → invite pending ⏳ (27 Nov)
- [ ] (Optional) Make the repo Private 🔒 — still Public

## Phase 1: The server (Node.js + Express) 🧑‍🍳 (20 marks)
- [x] Create `server.js` that starts Express on port 3000 🎯 *What does Express do? What is middleware?*
- [x] Serve the `public/` folder (HTML, CSS, JS, images) with `express.static` 🎯
- [x] Create `.env` (made from `.env.example` with a random local DB password — open it to see the password)
- [x] Start the database: `docker compose up -d` → `docker ps` shows `bubblegum_db` (healthy) ✅
- [ ] Workbench: edit "CCT Database" (or make a new "Bubblegum Shop") → 127.0.0.1, port **3306**, user root, password from `.env`
- [x] Run `npm run dev` and open `http://localhost:3000` + `/api/health` 💾

## Phase 2: The database 📒 (20 marks)
- [x] Connect the server to the database (`db.js` with a mysql2 pool + `.env`) — tested with `/api/health` 🎯 *How does your app connect to the DB? What is a pool?*
- [x] Run `database/schema.sql` in Workbench → creates the `bubblegum_shop` database 🎯 *What is a schema? CREATE DATABASE / USE*
- [x] … and the **users** table (id, name, email UNIQUE, password hash, created_at) 🎯 *PRIMARY KEY, AUTO_INCREMENT, NOT NULL, UNIQUE*
- [x] … and the **products** table (name, description, price DECIMAL, image path, size, item_condition) 🎯 *Why DECIMAL for money? Why save only the image path?*
- [x] Write a short **description** for each product (the brief needs one, and CA1 cards don't have it!)
- [x] Give every product ONE number price → split into "Cropped Star Tank" €12 + "Caramel Low-Rise Mini Skirt" €22 (7 products now)
- [x] Run `database/seed.sql` in Workbench → inserts the 7 products 🎯 *Show an INSERT and a SELECT*
- [x] Test that the data is there (SELECT + COUNT = 7) 💾

## Phase 3: Product catalogue 👗 (part of 20 marks)
- [x] Route `GET /api/products` that reads products from the DB 🎯 *What is an API route? What is JSON?*
- [x] Change `closet.html`: remove the hard-coded cards, leave an empty grid
- [x] New `products.js`: use `fetch()` to get the products and build the cards (createElement + textContent = safe from XSS 🎯) 🎯 *What is fetch? async/await?*
- [x] Each card shows image, name, description, size/condition, price
- [x] "Add to basket" button on each card (becomes "In your basket ✓")
- [ ] Small fix: item7 photo crops the head → keep the top of photos visible (CA1 `show-top`)
- [ ] (Bonus) Home page "Fresh in the Closet" also loaded from the DB 💾
- [x] (Polish) Last row had 1 lonely card → centred with flexbox (`justify-content: center` on `#productGrid` only) 🎯 *Grid vs Flexbox?*

## Phase 4: Register and login 🔐 (15 marks)
- [x] Create `register.html` with a form (Full Name, Email, Password, Repeat Password — nothing else!)
- [x] Reset file for testing: `npm run reset-db` (empties users + re-seeds products) 🔄
- [x] Create `login.html` with a form (email, password)
- [x] Frontend validation in JS (empty fields, email format, password length, passwords match) — reuse CA1 logic!
- [x] Install `bcrypt` and hash passwords before saving 🎯 *What is hashing? Why not save the real password?*
- [x] Route `POST /api/register`: check the data, check the email is not already used, save the user 🎯 *What is the `?` placeholder? (SQL injection)*
- [x] Route `POST /api/login`: find the user, compare the password with `bcrypt.compare` 🎯 *Why the same message for wrong email and wrong password?*
- [x] Show friendly error messages (wrong password, email already exists…) 🎯 *Error handling / status codes 200, 201, 400, 401, 409, 500*
- [x] 📝 Make errors super visible: red border on the wrong field + message + a top summary box (register ✅, login ✅)
- [x] 📝 Validate on the SERVER too (never trust the browser alone) 🎯 *Why validate twice?* (register ✅)
- [x] Remember who is logged in (localStorage `currentUser`, via `auth.js` on every page) and show "Hi, name!" + Logout 🎯 *Limitation: a real shop would use sessions/tokens* 💾

## Phase 5: Shopping basket 🧺 (part of 20 marks)
- [x] "Add to basket" saves the product in the basket (localStorage, `basket.js`) 🎯 *What is localStorage? Why JSON.stringify/parse?*
- [x] Each pre-loved piece can only be added ONCE (one-of-a-kind!) 🎯 *Why no quantity?*
- [x] Create `basket.html` + `basket-page.js`: list the products in the basket (+ empty basket message)
- [x] "Remove" button for each item (`.filter`)
- [x] Calculate and show the total price (`.reduce`) 🎯 *How is the total calculated?*
- [x] Basket counter in the menu (e.g. "Basket (2)") on every page 💾

## Phase 6: Checkout ✅ (10 marks, with the frontend)
- [x] Create `checkout.html` + `checkout.js`: show the items + total (login needed first, `login.html?next=checkout.html` comes back)
- [x] "Place order" button → confirmation message ("Thank you, Name! Your order #N has been placed...")
- [x] Empty the basket after the order
- [x] (Bonus) Save the order in the DB with `POST /api/orders` → tables `orders` + `order_items` (FOREIGN KEYs, TRANSACTION, server recalculates the total) 🎯 *Why does the server calculate the total? What is a transaction?* 💾

## Phase 7: Frontend polish 💅
- [x] Add the new pages to the menu on every page (Basket, Login/Register)
- [x] Make it **responsive**: `@media` at 1040px (side padding), 900px (2 columns, header stacks, menu wraps, About 1 column) and 600px (1 column, smaller padding, basket rows, footer stacks) — tested on phone 375px + tablet 768px, no sideways scroll 🎯 *What makes a site responsive? viewport meta + @media + flexible grid*
- [x] 📝 Colours: **my decision = KEEP my palette** (Y2K / Clueless storytelling). Checked WCAG contrast: every text colour passes AA (plum on cream 13.6:1, on pink 8.8:1, price 5.9:1, buttons 5.5:1, footer 6.9:1, errors 5.7:1) 🎯 *Why these colours?*
- [ ] 📝 Improve the layout: consistent spacing, aligned cards, a clear menu with Basket + Login
- [x] 📝 Contact form: add the same visible error style as register/login (red borders + summary box + alert() pop-up listing every problem + success pop-up + novalidate + email format + accents in names)
- [ ] Check accessibility: `alt` text, labels on every input, semantic tags 🎯
- [x] Contact page: keep the CA1 validation working (my CA1 logic + comments kept, new parts marked `// CA2:`)
- [ ] Test everything: register → login → browse → add/remove → checkout 💾

## Phase 8: Hand-in 📦
- [ ] Clean the code and comments (I need to be able to explain every line!)
- [ ] 📝 Check every JS file and `server.js` has clear comments on each function/route
- [x] `README.md`: what it is, features, how to install and run, structure, API routes, database, design decisions, limitations
- [ ] README: fill in the **References** section (Harvard) at the bottom
- [ ] Harvard references (images, any outside code or tutorials)
- [ ] CCT assessment cover page
- [ ] Final GitHub push (count: 8–10+ commits?) 💾
- [ ] Zip ONE folder (without `node_modules`) and upload to Moodle

## Phase 9: Video (max 6 min, mp4, MY voice) 🎬 (15 marks with the Q&A)
- [ ] Write a short script
- [ ] 0:00–2:00 Demo: register, login, browse, basket, checkout
- [ ] 2:00–6:00 Code: HTML, CSS, JS, Express routes, DB connection, how data is saved and read
- [ ] 📝 In the demo, type a WRONG input on purpose to show the validation working
- [ ] 📝 Record in mp4 and check it is under 6:00 (CA1 was too long!)
- [ ] Upload to Google Drive, set "anyone with the link can view", and submit the link

## Phase 10: Q&A practice 🎤
- [ ] Review all the 🎯 topics above
- [ ] Practise explaining the "journey": browser → Express → database → back to the browser
- [ ] Write the student reflection (using my difficulties log)
