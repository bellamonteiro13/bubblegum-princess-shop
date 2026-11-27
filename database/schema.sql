-- =====================================================================
-- schema.sql : builds the database for the Bubblegum Princess shop
-- How to run: open this file in MySQL Workbench and click the
-- lightning bolt ⚡ (Execute all). It is safe to run more than once.
-- =====================================================================


-- STEP 1: create our own database (our "apartment" inside the MySQL "building")
-- IF NOT EXISTS = only create it if it isn't there yet, so no error the 2nd time
-- utf8mb4 = can save every character, even emojis 💖 and accents like "ã"
CREATE DATABASE IF NOT EXISTS bubblegum_shop
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;


-- STEP 2: go inside the apartment
-- every command after this line happens inside bubblegum_shop
USE bubblegum_shop;


-- STEP 3: the USERS table (the customers' list)
-- this is where register saves people and login looks for them
CREATE TABLE IF NOT EXISTS users (
  id         INT AUTO_INCREMENT PRIMARY KEY,   -- ticket number 1, 2, 3... MySQL fills it in by itself
  name       VARCHAR(100) NOT NULL,            -- NOT NULL = this box can't be empty
  email      VARCHAR(255) NOT NULL UNIQUE,     -- UNIQUE = two people can't use the same email
  password   VARCHAR(255) NOT NULL,            -- ONLY the bcrypt HASH goes here, never the real password!
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP -- the date/time the account was made (automatic)
);


-- STEP 4: the PRODUCTS table (the clothes in the closet)
-- the closet page will ask the server, and the server will read from here
CREATE TABLE IF NOT EXISTS products (
  id             INT AUTO_INCREMENT PRIMARY KEY,
  name           VARCHAR(150)  NOT NULL,
  description    TEXT          NOT NULL,       -- TEXT = longer writing than VARCHAR
  price          DECIMAL(6,2)  NOT NULL,       -- money: up to 6 digits, 2 after the dot (e.g. 18.00)
  image          VARCHAR(255)  NOT NULL,       -- just the PATH to the photo (e.g. images/item1.jpg), not the photo itself
  size           VARCHAR(10),                  -- S, M, L... (can be empty)
  item_condition VARCHAR(50)                   -- "condition" is a reserved word in MySQL, so I used item_condition
);


-- STEP 5: check it worked 👀
SHOW TABLES;      -- should list: products, users
DESCRIBE users;    -- shows the columns of users
DESCRIBE products; -- shows the columns of products
