// =====================================================================
// basket-page.js : draws the basket page from localStorage
// It uses the helpers from basket.js (getBasket, removeFromBasket, ...)
// =====================================================================

const basketList = document.getElementById("basketList");
const basketTotal = document.getElementById("basketTotal");
const emptyBasket = document.getElementById("emptyBasket");
const checkoutArea = document.getElementById("checkoutArea");

// renderBasket: (re)draws the whole list + total
// we call it when the page opens AND every time something is removed
function renderBasket() {
  const basket = getBasket();
  basketList.innerHTML = ""; // clear the old list before drawing again (we only clear, no HTML text goes in)

  // EMPTY basket: show the friendly message and hide the total
  if (basket.length === 0) {
    emptyBasket.hidden = false;
    basketTotal.textContent = "";
    checkoutArea.hidden = true; // nothing to check out
    return;
  }
  emptyBasket.hidden = true;
  checkoutArea.hidden = false; // show the "Go to checkout" button

  // one row for each item
  basket.forEach(function (item) {
    basketList.appendChild(createBasketRow(item));
  });

  // the total, e.g. "Total (3 items): €48.00"
  const word = basket.length === 1 ? "item" : "items"; // 1 item / 2 items
  basketTotal.textContent =
    "Total (" + basket.length + " " + word + "): " + formatPrice(getBasketTotal());
}

// createBasketRow: builds ONE row → [photo] name ........ €12.00 [Remove]
function createBasketRow(item) {
  const row = document.createElement("li");
  row.className = "basket-item";

  const img = document.createElement("img");
  img.src = item.image;
  img.alt = item.name;

  const name = document.createElement("p");
  name.className = "basket-item-name";
  name.textContent = item.name;

  const price = document.createElement("p");
  price.className = "price";
  price.textContent = formatPrice(item.price);

  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.className = "remove-button";
  removeButton.textContent = "Remove ✕";
  // aria-label = a clearer name for screen readers: "Remove Cropped Star Tank"
  removeButton.setAttribute("aria-label", "Remove " + item.name + " from the basket");

  // when clicked: take it out of localStorage, then draw the page again
  removeButton.addEventListener("click", function () {
    removeFromBasket(item.id);
    renderBasket();
  });

  row.append(img, name, price, removeButton);
  return row;
}

// draw the page as soon as it opens
renderBasket();
