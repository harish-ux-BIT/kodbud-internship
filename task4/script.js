// ---------- Get the elements from the page ----------
const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const messageInput = document.getElementById("message");
const counter = document.getElementById("counter");
const successMsg = document.getElementById("successMsg");

const MAX_MESSAGE = 300;
messageInput.maxLength = MAX_MESSAGE;

// ---------- Helper functions ----------

// Show an error under a field and turn its border red
function showError(input, message) {
  document.getElementById(input.id + "Error").textContent = message;
  input.classList.add("invalid");
  input.classList.remove("valid");
}

// Clear the error and turn the border green
function showValid(input) {
  document.getElementById(input.id + "Error").textContent = "";
  input.classList.remove("invalid");
  input.classList.add("valid");
}

// ---------- Validation rules (each returns true or false) ----------

function validateName() {
  const value = nameInput.value.trim();

  if (value === "") {
    showError(nameInput, "Name is required.");
    return false;
  }
  if (value.length < 2) {
    showError(nameInput, "Name must be at least 2 characters.");
    return false;
  }
  // Letters, spaces, dots, apostrophes and hyphens only
  if (!/^[A-Za-z][A-Za-z .'-]*$/.test(value)) {
    showError(nameInput, "Name can contain only letters and spaces.");
    return false;
  }
  showValid(nameInput);
  return true;
}

function validateEmail() {
  const value = emailInput.value.trim();

  if (value === "") {
    showError(emailInput, "Email is required.");
    return false;
  }
  // Basic email format: something@something.something
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
    showError(emailInput, "Enter a valid email, like name@example.com.");
    return false;
  }
  showValid(emailInput);
  return true;
}

function validatePhone() {
  // Remove spaces and dashes, then allow an optional +91 or 0 at the start
  const value = phoneInput.value.replace(/[\s-]/g, "");

  if (value === "") {
    showError(phoneInput, "Phone number is required.");
    return false;
  }
  // Indian mobile number: 10 digits starting with 6, 7, 8 or 9
  if (!/^(\+91|91|0)?[6-9]\d{9}$/.test(value)) {
    showError(phoneInput, "Enter a valid 10-digit mobile number.");
    return false;
  }
  showValid(phoneInput);
  return true;
}

function validateMessage() {
  const value = messageInput.value.trim();

  if (value === "") {
    showError(messageInput, "Message is required.");
    return false;
  }
  if (value.length < 10) {
    showError(messageInput, "Message must be at least 10 characters.");
    return false;
  }
  showValid(messageInput);
  return true;
}

// ---------- Live checks while the user types or leaves a field ----------

nameInput.addEventListener("blur", validateName);
emailInput.addEventListener("blur", validateEmail);
phoneInput.addEventListener("blur", validatePhone);
messageInput.addEventListener("blur", validateMessage);

// Once a field has been marked wrong, re-check on every key press
[
  [nameInput, validateName],
  [emailInput, validateEmail],
  [phoneInput, validatePhone],
  [messageInput, validateMessage],
].forEach(([input, check]) => {
  input.addEventListener("input", () => {
    successMsg.hidden = true;
    if (input.classList.contains("invalid")) check();
  });
});

// Character counter for the message box
messageInput.addEventListener("input", () => {
  counter.textContent = messageInput.value.length + " / " + MAX_MESSAGE;
});

// ---------- When the form is submitted ----------

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading

  // Run every check (do not stop at the first one, so all errors show)
  const results = [
    validateName(),
    validateEmail(),
    validatePhone(),
    validateMessage(),
  ];

  if (results.every(Boolean)) {
    // Everything is correct
    successMsg.hidden = false;
    form.reset();
    counter.textContent = "0 / " + MAX_MESSAGE;
    [nameInput, emailInput, phoneInput, messageInput].forEach((input) => {
      input.classList.remove("valid", "invalid");
    });
  } else {
    successMsg.hidden = true;
    // Move the cursor to the first field with a problem
    form.querySelector(".invalid").focus();
  }
});
