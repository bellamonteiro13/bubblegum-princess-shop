// =====================================================================
// checkout.js : shows the order and places it (simulated, no real payment)
// It uses getCurrentUser (auth.js) and getBasket/getBasketTotal (basket.js)
// =====================================================================

const loginNeeded = document.getElementById("loginNeeded");
const emptyCheckout = document.getElementById("emptyCheckout");
const orderSummary = document.getElementById("orderSummary");
const checkoutList = document.getElementById("checkoutList");
const checkoutTotal = document.getElementById("checkoutTotal");
const checkoutError = document.getElementById("checkoutError");
const placeOrderButton = document.getElementById("placeOrderButton");
const orderConfirmation = document.getElementById("orderConfirmation");

// showCheckout: decides which box to show when the page opens
function showCheckout() {
  const user = getCurrentUser();
  const basket = getBasket();

  // 1) nobody logged in → ask them to log in first
  if (!user) {
    loginNeeded.hidden = false;
    return;
  }

  // 2) logged in but the basket is empty → send them to the closet
  if (basket.length === 0) {
    emptyCheckout.hidden = false;
    return;
  }

  // 3) all good → list every item: "Plaid Dream Crop ........ €14.00"
  basket.forEach(function (item) {
    const row = document.createElement("li");

    const name = document.createElement("span");
    name.textContent = item.name;

    const price = document.createElement("span");
    price.className = "price";
    price.textContent = formatPrice(item.price);

    row.append(name, price);
    checkoutList.appendChild(row);
  });

  checkoutTotal.textContent = "Total: " + formatPrice(getBasketTotal());
  orderSummary.hidden = false;
}

// placeOrder: sends the order to the server
async function placeOrder() {
  const user = getCurrentUser();
  // we only send the product IDS: the server looks up the real prices itself
  // .map = "make a new list with just the id of each item"
  const productIds = getBasket().map(function (item) {
    return item.id;
  });

  // disable the button while we wait, so a double-click can't order twice
  placeOrderButton.disabled = true;
  placeOrderButton.textContent = "Placing your order...";
  checkoutError.hidden = true;

  try {
    const response = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: user.id, productIds: productIds })
    });
    const result = await response.json();

    if (!response.ok) {
      // 400 or 500: show the problem and let the customer try again
      throw new Error(result.message);
    }

    // SUCCESS: empty the basket (saveBasket also updates "Basket (0)" in the menu)
    saveBasket([]);

    // swap the summary for the confirmation message
    orderSummary.hidden = true;
    orderConfirmation.textContent =
      "Thank you, " + user.name.split(" ")[0] + "! Your order #" + result.orderId +
      " has been placed. Total paid: " + formatPrice(Number(result.total)) +
      ". Your pre-loved pieces are getting ready for their new home.";
    orderConfirmation.hidden = false;
  } catch (error) {
    console.error("Order failed:", error);
    checkoutError.textContent = error.message || "We couldn't place your order. Please try again.";
    checkoutError.hidden = false;
    // let them try again
    placeOrderButton.disabled = false;
    placeOrderButton.textContent = "Place order ♥";
  }
}

placeOrderButton.addEventListener("click", placeOrder);
showCheckout();
