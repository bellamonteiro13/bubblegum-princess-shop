// =====================================================================
// auth.js : runs on EVERY page and updates the menu 👋
// - logged in  → hide "Login" / "Register", show "Hi, Name!" + Logout
// - logged out → show "Login" / "Register"
// =====================================================================

// getCurrentUser: reads who is logged in from localStorage
// returns the user object, or null if nobody is logged in
function getCurrentUser() {
  try {
    // getItem gives back the TEXT we saved; JSON.parse turns it into an object again
    return JSON.parse(localStorage.getItem("currentUser"));
  } catch (error) {
    // the saved text was broken somehow: act like nobody is logged in
    return null;
  }
}

// updateMenu: changes the menu depending on whether someone is logged in
function updateMenu() {
  const user = getCurrentUser();
  const menu = document.querySelector(".menu-list");
  if (!menu || !user) {
    return; // nobody logged in: the menu stays with Login + Register
  }

  // hide every item marked "guest-only" (Login and Register)
  menu.querySelectorAll(".guest-only").forEach(function (item) {
    item.hidden = true;
  });

  // build: <li class="menu-greeting">Hi, Isabella! 💖</li>
  const greeting = document.createElement("li");
  greeting.className = "menu-greeting";
  // split(" ")[0] = only the first name, so the menu doesn't get too long
  greeting.textContent = "Hi, " + user.name.split(" ")[0] + "! 💖";

  // build: <li><button class="logout-button">Logout</button></li>
  const logoutItem = document.createElement("li");
  const logoutButton = document.createElement("button");
  logoutButton.type = "button";
  logoutButton.className = "logout-button";
  logoutButton.textContent = "Logout";

  // when clicked: forget the user and go back to the home page
  logoutButton.addEventListener("click", function () {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
  });

  logoutItem.appendChild(logoutButton);
  menu.append(greeting, logoutItem);
}

updateMenu();
