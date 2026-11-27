// find the form on the page contact using the id!!
const form= document.getElementById("contactForm");
// document - read the whole page 
// get element by id () - find the exact element with this unique id 
// const form - save it in a box call form cause we're going to use later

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

document.getElementById("nameError").textContent = ""; 
document.getElementById("phoneError").textContent = ""; 
document.getElementById("emailError").textContent = ""; 
document.getElementById("subjectError").textContent = ""; 
document.getElementById("messageError").textContent = ""; 
document.getElementById("formSuccess").textContent = "";

// we start believing the form is valid 
let isValid = true;
//  textContent - basically it is to clear the boxes, so if the user makes a mistake he can fix it 
// let isValid = true - it's my validation; in case there is any problem, its a thumbs down
// const - never changes it 
// let - it is like a jar that can change later; if fits the requirement its okay, if it is not lets go again

// NAME: the validation is cannot be empty, only have letters and spaces
if (name === "") {
document.getElementById("nameError").textContent = "Please enter your name.";
isValid = false; 
} else if (!/^[A-Za-z ]+$/.test(name)) { 
  document.getElementById("nameError").textContent = "Your name can only have letters and spaces."; 
  isValid = false;
 }

  // if the name is empty ... its gonna show an error 
  // /^[A-Za-z ]+$/ - a pattern for regex it only allows the shapes A-Z,a-z and space
  // ^ - start; $ - end(this is gonna chwck the whole name, from the start to finish)
  // + - it is for one or more 
  // .test(name) - this is just a method to ask like does the name fit the stencil? 
  // ! - A BIG NOT if its a no and the name does not fit its an ERROR!!!


  // PHONE: rules are cannot be empty, it is only numbers, 9 or 10 digits
  if(phone==="") {
    document.getElementById("phoneError").textContent = "Please enter your phone number.";
    isValid = false;
  } else if (!/^[0-9]{9,10}$/.test(phone)){
    document.getElementById("phoneError").textContent = "Please enter 9 or 10 digits (number only)";
    isValid = false;
  }
  // [0-9] - only numbers!!!
  // {9,10} - at least 9, at most 10 of them

// EMAIL: cannot be empty
if (email ==="") {
  document.getElementById("emailError").textContent = "Please enter your email.";
  isValid = false;
}

// SUBJECT: The user has to pick up one option 
if (subject==="") {
  document.getElementById("subjectError").textContent = "Please choose one choice";
  isValid = false;
}

// MESSAGE: cannot be empty 
if (message==="") {
  document.getElementById("messageError").textContent = "Please write a message.";
  isValid = false;
}
// if everything passed yeahhh, that means u can send the form and im gonna display a thank u message
if (isValid) {
  document.getElementById("formSuccess").textContent = "Thank you for your message!";
  form.reset();
}
//  if (isValid) = it is a thumbs up like yeah! everything is correct 
// form.reset()= it is important to have this here cause it is gonna empty all the boxes and get ready for the next customer
});
