// =====================================================
// login.js – Only for account.html
// Normal register and login with localStorage (Lecture 9 pattern).
// Google login is in auth.js. Both save "currentUser", so every
// page reads the login state from one place.
// PRACTICE ONLY: real websites never keep passwords in the browser.
// =====================================================

const authForms = document.querySelector("#authForms");
const localCard = document.querySelector("#localCard");
const localName = document.querySelector("#localName");
const localEmail = document.querySelector("#localEmail");
const localLogoutBtn = document.querySelector("#localLogoutBtn");
const navAccountLink = document.querySelector("#navAccount");

// ---------- Show the right part of the page ----------
function showLoginState() {
  const user = JSON.parse(localStorage.getItem("currentUser"));

  if (user && user.provider === "local") {
    // Logged in with the normal form
    authForms.hidden = true;
    localCard.hidden = false;
    localName.textContent = user.name;
    localEmail.textContent = user.email;
    navAccountLink.textContent = "Account (" + user.name + ")";
  } else {
    // Not logged in with the normal form
    localCard.hidden = true;
  }
}

// ---------- REGISTER ----------
const registerForm = document.querySelector("#registerForm");
const registerMsg = document.querySelector("#registerMsg");

registerForm.addEventListener("submit", function (event) {
  event.preventDefault();   // stay on this page

  const name = registerForm.regName.value.trim();
  const email = registerForm.regEmail.value.trim();
  const pass = registerForm.regPass.value;
  const pass2 = registerForm.regPass2.value;

  // A rule HTML cannot check: the two passwords must be the same
  if (pass !== pass2) {
    registerMsg.textContent = "The passwords are not the same.";
    return;
  }

  // Read all users (empty list if there are none yet)
  const users = JSON.parse(localStorage.getItem("users")) || [];

  // The email must not be used before
  if (users.find((u) => u.email === email)) {
    registerMsg.textContent = "This email is already registered. Please log in.";
    return;
  }

  users.push({ name: name, email: email, pass: pass });
  localStorage.setItem("users", JSON.stringify(users));

  // Log the new user in at once (no password in currentUser)
  localStorage.setItem("currentUser", JSON.stringify({
    name: name,
    email: email,
    provider: "local"
  }));

  registerForm.reset();
  registerMsg.textContent = "";
  showLoginState();
});

// ---------- LOGIN ----------
const loginForm = document.querySelector("#loginForm");
const loginMsg = document.querySelector("#loginMsg");

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const email = loginForm.loginEmail.value.trim();
  const pass = loginForm.loginPass.value;

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find((u) => u.email === email && u.pass === pass);

  if (!user) {
    loginMsg.textContent = "Wrong email or password.";
    return;
  }

  localStorage.setItem("currentUser", JSON.stringify({
    name: user.name,
    email: user.email,
    provider: "local"
  }));

  loginForm.reset();
  loginMsg.textContent = "";
  showLoginState();
});

// ---------- LOGOUT (normal login) ----------
localLogoutBtn.addEventListener("click", function () {
  localStorage.removeItem("currentUser");
  authForms.hidden = false;
  localCard.hidden = true;
  navAccountLink.textContent = "Login / Account";
  document.querySelector("#loginBtn").hidden = false;   // Google button again
});

showLoginState();
