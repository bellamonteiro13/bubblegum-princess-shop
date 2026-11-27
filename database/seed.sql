-- =====================================================================
-- seed.sql : fills the products table with the clothes from my CA1 closet
-- "seed" = the first data we plant in the database
-- How to run: run schema.sql FIRST, then open this file in Workbench
-- and click the lightning bolt. Safe to run more than once.
-- =====================================================================

-- go inside our shop's database
USE bubblegum_shop;

-- empty the products table first, so running this file twice
-- doesn't create the same clothes twice (TRUNCATE also restarts the id at 1)
-- order_items points to products (a FOREIGN KEY), and MySQL refuses to TRUNCATE a
-- table that others point to. So we switch the check off for a moment, then back on.
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE products;
SET FOREIGN_KEY_CHECKS = 1;

-- INSERT INTO = "write new rows in this table"
-- (the list of columns) VALUES (the data, in the SAME order as the columns)
-- one ( ... ) = one product, separated by commas
-- I don't write the id: AUTO_INCREMENT gives 1, 2, 3... by itself
-- the ORDER of the rows here = the order on the closet page (ORDER BY id).
-- The Star Tank and the Caramel Skirt share the same photo, so I keep them
-- apart (Plaid goes between them) so the closet doesn't show the same photo twice side by side
INSERT INTO products (name, description, price, image, size, item_condition) VALUES
(
  'Bubblegum Cropped Baby Tee & Denim Y2K Mini Skirt',
  'A sweet pink baby tee with a blue denim mini skirt, the full early-2000s look in one outfit.',
  18.00, 'images/item1.jpg', 'M', 'Excellent'
),
(
  'Cropped Star Tank',
  'White cropped tank with a tiny red star. Easy to style with jeans, skirts or anything in your closet.',
  12.00, 'images/item2.jpg', 'M', 'Very Good'
),
(
  'Plaid Dream Crop',
  'Long-sleeve cropped top in a blue, white and black plaid pattern. Perfect for lectures and coffee dates.',
  14.00, 'images/item4.jpg', 'S', 'Excellent'
),
(
  'Caramel Low-Rise Mini Skirt',
  'Brown low-rise mini skirt in a warm caramel colour, a true Y2K classic.',
  22.00, 'images/item2.jpg', 'M', 'Very Good'
),
(
  'Midnight Off-Shoulder Top',
  'Navy off-the-shoulder long-sleeve top that goes with cargo trousers or your favourite jeans.',
  16.00, 'images/item6.jpg', 'S', 'Very Good'
),
(
  'Zebra Crush Crop Top',
  'Zebra-print long-sleeve crop top for when you want a bold, fun outfit.',
  15.00, 'images/item5.jpg', 'M', 'Good'
),
(
  'Hot Pink Tank & Leopard Pants',
  'Hot pink cropped tank with leopard-print pants, a confident set for nights out.',
  24.00, 'images/item7.jpg', 'M', 'Excellent'
);

-- check it worked SELECT = "read rows from this table" (* = all the columns)
SELECT * FROM products;

-- bonus check: how many products? (the brief asks for at least 5)
SELECT COUNT(*) AS total_products FROM products;
