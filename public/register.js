// =====================================================================
// register.js : checks the register form and sends it to the server 📝
// Same idea as my CA1 contact form (isValid + error messages), but now:
//  - errors are IMPOSSIBLE to miss (red border + message + summary box)
//  - if everything is OK, the data goes to the server with fetch()
// =====================================================================

// find the form and the summary box on register.html
const registerForm = document.getElementById("registerForm");
const formSummary = document.getElementById("formSummary");

// the 4 field ids, so we can loop over them instead of repeating code
const FIELDS = ["fullName", "email", "password", "repeatPassword"];

// the same "stencils" (regex) as the server, so the rules are identical
// \p{L} = any letter in any language (accents like "ê" are OK)
const NAME_PATTERN = /^[\p{L} '-]{2,100}$/u;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

// ---------------------------------------------------------------------
// small helper functions (each one does ONE job)
// ---------------------------------------------------------------------

// showFieldError: paints ONE field red and writes the message under it
function showFieldError(fieldId, message) {
  const input = document.getElementById(fieldId);
  input.classList.add("input-error");           // red border (style.css)
  input.setAttribute("aria-invalid", "true");   // tells screen readers "this field is wrong"
  document.getElementById(fieldId + "Error").textContent = message;
}

// clearErrors: removes every red border and message before checking again
function clearErrors() {
  FIELDS.forEach(function (fieldId) {
    const input = document.getElementById(fieldId);
    input.classList.remove("input-error");
    input.removeAttribute("aria-invalid");
    document.getElementById(fieldId + "Error").textContent = "";
  });
  formSummary.hidden = true;
  formSummary.textContent = "";
  formSummary.className = "form-summary";
}

// showSummary: the big box at the top. type = "error" (pink) or "success" (green)
function showSummary(message, type) {
  formSummary.textContent = message;
  formSummary.className = "form-summary " + type;
  formSummary.hidden = false;
}

// validateForm: checks the 4 rules and returns an object with the problems
// (an empty object {} means everything is fine)
function validateForm(data) {
  const errors = {};

  if (data.fullName === "") {
    errors.fullName = "Please enter your full name.";
  } else if (!NAME_PATTERN.test(data.fullName)) {
    errors.fullName = "Your name can only have letters and spaces (at least 2).";
  }

  if (data.email === "") {
    errors.email = "Please enter your email.";
  } else if (!EMAIL_PATTERN.test(data.email)) {
    errors.email = "Please enter a valid email, like name@example.com.";
  }

  if (data.password === "") {
    errors.password = "Please choose a password.";
  } else if (data.password.length < MIN_PASSWORD_LENGTH) {
    errors.password = "Your password needs at least " + MIN_PASSWORD_LENGTH + " characters.";
  }

  if (data.repeatPassword === "") {
    errors.repeatPassword = "Please repeat your password.";
  } else if (data.password !== data.repeatPassword) {
    errors.repeatPassword = "The passwords don't match.";
  }

  return errors;
}

// ---------------------------------------------------------------------
// what happens when the user clicks "Create account"
// ---------------------------------------------------------------------
registerForm.addEventListener("submit", async function (event) {
  event.preventDefault(); // "wait, don't send yet!" (same as my CA1 form)
  clearErrors();

  // collect what the user typed (.trim() cuts spaces; NOT on passwords,
  // because a space can be part of a password on purpose)
  const data = {
    fullName: document.getElementById("fullName").value.trim(),
    email: document.getElementById("email").value.trim(),
    password: document.getElementById("password").value,
    repeatPassword: document.getElementById("repeatPassword").value
  };

  // 1) CHECK IN THE BROWSER first (fast, no need to bother the server)
  const errors = validateForm(data);
  const problems = Object.keys(errors); // e.g. ["email", "password"]

  if (problems.length > 0) {
    // paint every wrong field red + its message
    problems.forEach(function (fieldId) {
      showFieldError(fieldId, errors[fieldId]);
    });
    // big summary on top, e.g. "Please fix 2 fields..."
    showSummary("Please fix " + problems.length + " field(s) highlighted below. ✋", "error");
    // put the cursor in the first wrong field, so the user knows where to start
    document.getElementById(problems[0]).focus();
    return; // STOP here: don't send anything to the server
  }

  // 2) everything looks OK → SEND it to the server
  try {
    const response = await fetch("/api/register", {
      method: "POST",                                   // POST = sending new data
      headers: { "Content-Type": "application/json" },  // "the package is JSON"
      body: JSON.stringify(data)                        // turn the object into JSON text
    });
    const result = await response.json(); // the server's answer

    if (response.ok) {
      // 201 Created 🎉
      showSummary(result.message + " Taking you to the login page...", "success");
      registerForm.reset(); // empty the boxes (same as CA1)
      // wait 2 seconds so the user can read the message, then go to login
      setTimeout(function () {
        window.location.href = "login.html";
      }, 2000);
    } else {
      // 400 (invalid data) or 409 (email already used): show the server's messages
      if (result.errors) {
        Object.keys(result.errors).forEach(function (fieldId) {
          showFieldError(fieldId, result.errors[fieldId]);
        });
      }
      showSummary(result.message, "error");
    }
  } catch (error) {
    // the server is off or there is no internet
    console.error("Register failed:", error);
    showSummary("We couldn't reach the server. Please try again later.", "error");
  }
});
