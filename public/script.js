// find the form on the page contact using the id!!
const form= document.getElementById("contactForm");
// document - read the whole page
// get element by id () - find the exact element with this unique id
// const form - save it in a box call form cause we're going to use later

// CA2: the big box at the top of the form (errors in pink, success in green)
const formSummary = document.getElementById("formSummary");

// CA2: the ids of my 5 fields, so I can loop over them instead of repeating the same line 5 times
const CONTACT_FIELDS = ["name", "phone", "email", "subject", "message"];

// CA2: showError - paints ONE field red AND writes its message under it
// (in CA1 I only wrote the message, so the lecturer didn't notice the validation.
//  now the wrong field gets a thick red border too, impossible to miss!)
function showError(fieldId, message) {
  const field = document.getElementById(fieldId);
  field.classList.add("input-error");           // red border + pink background (style.css)
  field.setAttribute("aria-invalid", "true");   // tells screen readers "this field is wrong"
  document.getElementById(fieldId + "Error").textContent = message;
}

// CA2: showSummary - the big box at the top. type = "error" (pink) or "success" (green)
function showSummary(message, type) {
  formSummary.textContent = message;
  formSummary.className = "form-summary " + type;
  formSummary.hidden = false;
}

// everytime the user clicks on button send, this function its gonna RUN
form.addEventListener ("submit", function(event) {

// this is to stop the page from refreshing so we can always check the fields first
  event.preventDefault();

// addEventListener - is a method that im calling! it is like a security checking everything
// function (event) {...} - the list to do when that happens
// event.preventDefault(); - it's like please wait dont send this yeeet


//please get the user input in each field
const name = document.getElementById("name").value.trim();
const phone = document.getElementById("phone").value.trim();
const email = document.getElementById("email").value.trim();
const subject = document.getElementById("subject").value;
const message = document.getElementById("message").value.trim();

// .value - what was written inside the box
// .trim() - cuts the empty spaces

// it is also important to clear old error messages before checking all again
// CA2: now I also remove the red borders, and hide the summary box
CONTACT_FIELDS.forEach(function (fieldId) {
  const field = document.getElementById(fieldId);
  field.classList.remove("input-error");
  field.removeAttribute("aria-invalid");
  document.getElementById(fieldId + "Error").textContent = "";
});
formSummary.hidden = true;

// we start believing the form is valid
let isValid = true;
//  textContent - basically it is to clear the boxes, so if the user makes a mistake he can fix it
// let isValid = true - it's my validation; in case there is any problem, its a thumbs down
// const - never changes it
// let - it is like a jar that can change later; if fits the requirement its okay, if it is not lets go again

// CA2: I count the problems, so the summary can say "Please fix 3 fields"
let problems = 0;

// NAME: the validation is cannot be empty, only have letters and spaces
if (name === "") {
  showError("name", "Please enter your name.");
  isValid = false;
  problems++;
} else if (!/^[\p{L} ]+$/u.test(name)) {
  showError("name", "Your name can only have letters and spaces.");
  isValid = false;
  problems++;
}

  // if the name is empty ... its gonna show an error
  // /^[\p{L} ]+$/u - a pattern for regex it only allows letters and space
  // CA2: in CA1 I used [A-Za-z], but that said "Inês" or "João" were wrong!
  //      \p{L} means "any letter in any language", and the u at the end turns this on
  // ^ - start; $ - end(this is gonna chwck the whole name, from the start to finish)
  // + - it is for one or more
  // .test(name) - this is just a method to ask like does the name fit the stencil?
  // ! - A BIG NOT if its a no and the name does not fit its an ERROR!!!


  // PHONE: rules are cannot be empty, it is only numbers, 9 or 10 digits
  if(phone==="") {
    showError("phone", "Please enter your phone number.");
    isValid = false;
    problems++;
  } else if (!/^[0-9]{9,10}$/.test(phone)){
    showError("phone", "Please enter 9 or 10 digits (numbers only).");
    isValid = false;
    problems++;
  }
  // [0-9] - only numbers!!!
  // {9,10} - at least 9, at most 10 of them

// EMAIL: cannot be empty
// CA2: and it must look like an email (something@something.something)
if (email ==="") {
  showError("email", "Please enter your email.");
  isValid = false;
  problems++;
} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  showError("email", "Please enter a valid email, like name@example.com.");
  isValid = false;
  problems++;
}
  // [^\s@]+ - one or more characters that are NOT a space and NOT an @
  // then an @, then more characters, then a dot, then more characters

// SUBJECT: The user has to pick up one option
if (subject==="") {
  showError("subject", "Please choose one option.");
  isValid = false;
  problems++;
}

// MESSAGE: cannot be empty
if (message==="") {
  showError("message", "Please write a message.");
  isValid = false;
  problems++;
}

// CA2: if something is wrong, show the big pink box at the top
// and put the cursor in the first wrong field, so the user knows where to start
if (!isValid) {
  showSummary("Please fix " + problems + " field(s) highlighted below.", "error");
  document.querySelector(".input-error").focus();

  // CA2: a real browser POP-UP too (alert), listing every problem, one per line
  // .map = take the error text of each field; .filter = keep only the ones that are not empty
  const errorList = CONTACT_FIELDS
    .map(function (fieldId) { return document.getElementById(fieldId + "Error").textContent; })
    .filter(function (text) { return text !== ""; });

  // setTimeout = wait a tiny moment (100 milliseconds) so the red borders appear
  // on the screen BEFORE the pop-up opens (an alert freezes the page while it is open)
  // "\n" = a new line, "- " = a little dash before each problem
  setTimeout(function () {
    alert("Please fix these fields:\n\n- " + errorList.join("\n- "));
  }, 100);
}

// if everything passed yeahhh, that means u can send the form and im gonna display a thank u message
if (isValid) {
  showSummary("Thank you for your message! We'll get back to you soon.", "success");
  form.reset();

  // CA2: and a pop-up to say thank you as well
  setTimeout(function () {
    alert("Thank you for your message! We'll get back to you soon.");
  }, 100);
}
//  if (isValid) = it is a thumbs up like yeah! everything is correct
// form.reset()= it is important to have this here cause it is gonna empty all the boxes and get ready for the next customer
});
