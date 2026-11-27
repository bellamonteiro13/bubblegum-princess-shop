// =====================================================================
// basket.js : the shopping basket, saved in the browser's localStorage
// Loaded on EVERY page, so every page can add items and show the counter.
//
// localStorage = a little notebook the browser keeps for each website.
//  - it survives refreshing the page and closing the tab
//  - it only saves TEXT, so we use JSON.stringify (object → text)
//    and JSON.parse (text → object)
//  - it lives in THIS browser only (another phone/browser has its own basket)
//
// What we save under the key "basket" is a list (array) like:
// [ { id: 2, name: "Cropped Star Tank", price: 12, image: "images/item2.jpg" }, ... ]
// =====================================================================

const BASKET_KEY = "basket"; // the "page name" in the notebook where the basket lives

// getBasket: reads the basket from localStorage
// returns an array (empty [] if there is nothing saved yet)
function getBasket() {
  try {
    const saved = localStorage.getItem(BASKET_KEY); // the TEXT we saved before (or null)
    const basket = JSON.parse(saved);               // text → array
    return Array.isArray(basket) ? basket : [];     // if it isn't a list, start empty
  } catch (error) {
    return []; // the saved text was broken: start with an empty basket
  }
}

// saveBasket: writes the whole basket back into localStorage
function saveBasket(basket) {
  localStorage.setItem(BASKET_KEY, JSON.stringify(basket)); // array → text
  updateBasketCounter(); // every time the basket changes, update "Basket (2)" in the menu
}

// isInBasket: true if this product is already in the basket
function isInBasket(productId) {
  // .some = "is there at least ONE item with this id?"
  return getBasket().some(function (item) {
    return item.id === productId;
  });
}

// addToBasket: puts one product in the basket
// returns true if it was added, false if it was already there
function addToBasket(product) {
  // pre-loved clothes are one-of-a-kind: there is only ONE of each piece,
  // so the same product can't be added twice (no quantity needed)
  if (isInBasket(product.id)) {
    return false;
  }

  const basket = getBasket();
  // we save only what the basket page needs
  // Number() because MySQL sends prices as text ("12.00")
  basket.push({
    id: product.id,
    name: product.name,
    price: Number(product.price),
    image: product.image
  });
  saveBasket(basket);
  return true;
}

// removeFromBasket: takes one product out of the basket
function removeFromBasket(productId) {
  // .filter = "keep every item EXCEPT the one with this id"
  const basket = getBasket().filter(function (item) {
    return item.id !== productId;
  });
  saveBasket(basket);
}

// getBasketTotal: adds up all the prices
function getBasketTotal() {
  // .reduce = walks through the list carrying a running total (starts at 0)
  return getBasket().reduce(function (total, item) {
    return total + item.price;
  }, 0);
}

// formatPrice: 34 → "€34.00" (always 2 decimals)
function formatPrice(value) {
  return "€" + value.toFixed(2);
}

// updateBasketCounter: writes how many items are in the basket in the menu
// (every page has <span class="basket-count"> inside the "Basket" link)
function updateBasketCounter() {
  const count = getBasket().length;
  document.querySelectorAll(".basket-count").forEach(function (span) {
    span.textContent = count;
  });
}

// when the page opens, show the right number straight away
updateBasketCounter();
