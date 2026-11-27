// =====================================================================
// products.js : fills the closet page with products FROM THE DATABASE
// The journey: this file → fetch("/api/products") → Express (server.js)
//              → MySQL → back to Express → back here as JSON → cards on the page
// =====================================================================

// find the empty shelf and the message on closet.html using their ids
const productGrid = document.getElementById("productGrid");
const productsMessage = document.getElementById("productsMessage");

// loadProducts: asks the server for the products and shows them
// async = this function has to WAIT for the server, so we can use "await" inside it
async function loadProducts() {
  try {
    // fetch = the browser sends a request to our server (like ordering at a counter)
    // await = wait here until the answer arrives
    const response = await fetch("/api/products");

    // response.ok is true when the status is 200-299 (everything fine)
    // if the server answered with an error (like 500), we jump to the catch below
    if (!response.ok) {
      throw new Error("Server answered with status " + response.status);
    }

    // .json() turns the JSON text into a real JavaScript array of products
    const products = await response.json();

    // no products in the database? tell the customer instead of showing an empty page
    if (products.length === 0) {
      productsMessage.textContent = "The closet is empty right now. Come back soon!";
      return; // stop the function here
    }

    // we have products: hide the "loading" message
    productsMessage.textContent = "";

    // forEach = "do this for EACH product in the list": build a card and put it on the shelf
    products.forEach(function (product) {
      const card = createProductCard(product);
      productGrid.appendChild(card); // appendChild = put the card inside the shelf
    });
  } catch (error) {
    // the server is off, the database is off, or there was no internet
    console.error("Could not load products:", error);
    productsMessage.textContent = "Oops! We couldn't load the closet. Please try again later.";
    productsMessage.classList.add("error-message"); // turns the message pink/red (style.css)
  }
}

// createProductCard: builds ONE card (the same HTML I wrote by hand in CA1)
// I use createElement + textContent instead of writing HTML text, because
// textContent never runs code: it's safer (it protects against XSS attacks)
function createProductCard(product) {
  // <article class="card">
  const card = document.createElement("article");
  card.className = "card";

  // <img src="images/item1.jpg" alt="...">
  const img = document.createElement("img");
  img.src = product.image;
  img.alt = product.name; // alt text for accessibility (screen readers)
  img.loading = "lazy";   // only download the photo when the customer scrolls near it

  // <h3>name</h3>
  const title = document.createElement("h3");
  title.textContent = product.name;

  // <p class="description">...</p>
  const description = document.createElement("p");
  description.className = "description";
  description.textContent = product.description;

  // <p>Size: M · Condition: Excellent</p>
  const details = document.createElement("p");
  details.className = "details";
  details.textContent = "Size: " + product.size + " · Condition: " + product.item_condition;

  // <p class="price">€18.00</p>
  // MySQL sends DECIMAL as text ("18.00"), so Number() turns it into a number
  // and toFixed(2) always shows 2 decimals
  const price = document.createElement("p");
  price.className = "price";
  price.textContent = "€" + Number(product.price).toFixed(2);

  // <button class="button add-button">Add to basket</button>
  const addButton = document.createElement("button");
  addButton.type = "button";
  addButton.className = "button add-button";

  // if this piece is ALREADY in the basket (e.g. the user came back to this page),
  // show it as added straight away
  if (isInBasket(product.id)) {
    markAsAdded(addButton);
  } else {
    addButton.textContent = "Add to basket";
  }

  // when clicked: put it in the basket (addToBasket lives in basket.js)
  addButton.addEventListener("click", function () {
    addToBasket(product);
    markAsAdded(addButton);
  });

  // put all the pieces inside the card, in order
  card.append(img, title, description, details, price, addButton);
  return card; // give the finished card back to loadProducts
}

// markAsAdded: changes the button so the customer SEES it worked
// disabled = can't click again (each pre-loved piece is one-of-a-kind!)
function markAsAdded(button) {
  button.textContent = "In your basket ✓";
  button.disabled = true;
  button.classList.add("added");
}

// run it as soon as the page loads!
loadProducts();
