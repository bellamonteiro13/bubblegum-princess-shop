// =====================================================================
// login.js : checks the login form, asks the server, remembers the user
// =====================================================================

const loginForm = document.getElementById("loginForm");
const formSummary = document.getElementById("formSummary");
const LOGIN_FIELDS = ["email", "password"];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// paint ONE field red + write its message (same idea as register.js)
function showFieldError(fieldId, message) {
  const input = document.getElementById(fieldId);
  input.classList.add("input-error");
  input.setAttribute("aria-invalid", "true");
  document.getElementById(fieldId + "Error").textContent = message;
}

// remove all red borders/messages before checking again
function clearErrors() {
  LOGIN_FIELDS.forEach(function (fieldId) {
    const input = document.getElementById(fieldId);
    input.classList.remove("input-error");
    input.removeAttribute("aria-invalid");
    document.getElementById(fieldId + "Error").textContent = "";
  });
  formSummary.hidden = true;
  formSummary.className = "form-summary";
}

// the big box on top: type = "error" (pink) or "success" (green)
function showSummary(message, type) {
  formSummary.textContent = message;
  formSummary.className = "form-summary " + type;
  formSummary.hidden = false;
}

loginForm.addEventListener("submit", async function (event) {
  event.preventDefault(); // wait, don't send yet!
  clearErrors();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  // 1) check in the browser first
  const errors = {};
  if (email === "") {
    errors.email = "Please enter your email.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email, like name@example.com.";
  }
  if (password === "") {
    errors.password = "Please enter your password.";
  }

  const problems = Object.keys(errors);
  if (problems.length > 0) {
    problems.forEach(function (fieldId) {
      showFieldError(fieldId, errors[fieldId]);
    });
    showSummary("Please fix " + problems.length + " field(s) highlighted below.", "error");
    document.getElementById(problems[0]).focus();
    return; // stop, don't call the server
  }

  // 2) ask the server: "are this email and password correct?"
  try {
    const response = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email, password: password })
    });
    const result = await response.json();

    if (response.ok) {
      // 3) REMEMBER who logged in, using the browser's localStorage
      // localStorage only saves TEXT, so JSON.stringify turns the object into text
      // (we save only id, name and email: NEVER the password)
      localStorage.setItem("currentUser", JSON.stringify(result.user));

      showSummary(result.message + " Taking you back to the shop...", "success");

      // wait 1.5 seconds so the user can read the message, then go to the shop
      // where to go next: back to checkout if the user came from there
      // (login.html?next=checkout.html), otherwise the closet.
      // We only allow pages we know, so nobody can send users to a strange website.
      const next = new URLSearchParams(window.location.search).get("next");
      const destination = next === "checkout.html" ? "checkout.html" : "closet.html";
      setTimeout(function () {
        window.location.href = destination;
      }, 1500);
    } else {
      // 400 = missing data, 401 = wrong email or password
      if (result.errors) {
        Object.keys(result.errors).forEach(function (fieldId) {
          showFieldError(fieldId, result.errors[fieldId]);
        });
      } else {
        // wrong email/password: mark BOTH (we don't say which one, on purpose)
        showFieldError("email", "");
        showFieldError("password", "");
      }
      showSummary(result.message, "error");
    }
  } catch (error) {
    console.error("Login failed:", error);
    showSummary("We couldn't reach the server. Please try again later.", "error");
  }
});
