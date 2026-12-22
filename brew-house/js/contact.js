// =====================================================
// contact.js – Only for about.html
// Checks the contact form with our own rules and error messages
// (Lecture 9: submit -> preventDefault -> read -> check -> use -> reset).
// =====================================================

const contactForm = document.querySelector("#contactForm");
const contactMsg = document.querySelector("#contactMsg");
const charCount = document.querySelector("#charCount");
const contactResult = document.querySelector("#contactResult");

// Live character counter ("input" fires on every key)
contactMsg.addEventListener("input", function () {
  charCount.textContent = contactMsg.value.length;
});

// Write an error under a field
function showError(id, text) {
  document.querySelector("#" + id).textContent = text;
}

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  // 1. Read the values
  const name = contactForm.contactName.value.trim();
  const email = contactForm.contactEmail.value.trim();
  const subject = contactForm.contactSubject.value;
  const message = contactMsg.value.trim();

  // 2. Clear old errors
  showError("nameError", "");
  showError("emailError", "");
  showError("subjectError", "");
  showError("msgError", "");
  contactResult.textContent = "";

  // 3. Check every field, and show all errors at once
  let valid = true;

  if (name.length < 2) {
    showError("nameError", "Please enter your name.");
    valid = false;
  }
  if (email === "") {
    showError("emailError", "Please enter your email.");
    valid = false;
  } else if (!email.includes("@")) {
    showError("emailError", "An email must contain @.");
    valid = false;
  }
  if (subject === "") {
    showError("subjectError", "Please choose a subject.");
    valid = false;
  }
  if (message.length < 10) {
    showError("msgError", "Please write at least 10 characters.");
    valid = false;
  }

  if (!valid) return;

  // 4. Use the data (here only a thank-you message) and 5. reset
  contactResult.textContent = `Thank you, ${name}! We will answer you soon.`;
  contactForm.reset();
  charCount.textContent = 0;
});
