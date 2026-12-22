// =====================================================
// auth.js – Login with Google using Firebase Authentication
// Taken from the Lecture 12 demo set (google-login-demo). Our small changes
// are marked "OUR CHANGE", so it works together with our normal login.
// Loaded on EVERY page with: <script type="module" src="js/auth.js"></script>
// Works only through a web server (Live Server or GitHub Pages), not by double-clicking the file.
// =====================================================

// 1. Load Firebase from Google's CDN (no installation needed).
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { firebaseConfig } from "./firebase-config.js";

// 2. Connect to YOUR Firebase project.
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// 3. Elements. Not every page has all of them, so we check before using them.
const loginBtn = document.querySelector("#loginBtn");
const logoutBtn = document.querySelector("#logoutBtn");
const greeting = document.querySelector("#greeting");      // home page
const userCard = document.querySelector("#userCard");      // account page
const userPhoto = document.querySelector("#userPhoto");
const userName = document.querySelector("#userName");
const userEmail = document.querySelector("#userEmail");
const authMsg = document.querySelector("#authMsg");
const navAccount = document.querySelector("#navAccount");  // nav link on every page
const authForms = document.querySelector("#authForms");    // OUR CHANGE: normal login forms (account page)

// 4. Sign in with a Google pop-up.
if (loginBtn) {
  loginBtn.addEventListener("click", async function () {
    try {
      await signInWithPopup(auth, provider);
      // No need to update the page here: onAuthStateChanged (below) does it.
    } catch (error) {
      showError(error);
    }
  });
}

// 5. Sign out.
if (logoutBtn) {
  logoutBtn.addEventListener("click", async function () {
    await signOut(auth);
  });
}

// 6. Runs when the page loads AND every time the user logs in or out.
//    Firebase remembers the login, so the user stays logged in on every page.
onAuthStateChanged(auth, function (user) {
  if (user) {
    // Logged in
    const name = user.displayName || user.email;

    // Save basic data in localStorage, so the rest of your site
    // (cart, normal login code) can read the login state too.
    localStorage.setItem("currentUser", JSON.stringify({
      name: name,
      email: user.email,
      provider: "google"
    }));

    if (greeting) greeting.textContent = `Welcome, ${name}!`;
    if (navAccount) navAccount.textContent = "Account (" + (user.displayName ? user.displayName.split(" ")[0] : "me") + ")";
    if (userCard) userCard.hidden = false;
    if (userName) userName.textContent = name;
    if (userEmail) userEmail.textContent = user.email;
    if (userPhoto && user.photoURL) {
      userPhoto.src = user.photoURL;
      userPhoto.hidden = false;
    }
    if (loginBtn) loginBtn.hidden = true;
    if (logoutBtn) logoutBtn.hidden = false;
    if (authMsg) authMsg.textContent = "";
    if (authForms) authForms.hidden = true;   // OUR CHANGE: hide the normal forms
  } else {
    // Not logged in with Google.
    // OUR CHANGE: a user who logged in with the normal form (provider "local")
    // must NOT be logged out here. main.js shows that user, so we stop.
    const savedUser = JSON.parse(localStorage.getItem("currentUser"));
    if (savedUser && savedUser.provider === "local") {
      if (loginBtn) loginBtn.hidden = true;   // already logged in, hide the Google button
      return;
    }

    // Logged out
    localStorage.removeItem("currentUser");

    if (greeting) greeting.textContent = "Welcome, guest!";
    if (navAccount) navAccount.textContent = "Login / Account";
    if (userCard) userCard.hidden = true;
    if (userPhoto) userPhoto.hidden = true;
    if (loginBtn) loginBtn.hidden = false;
    if (logoutBtn) logoutBtn.hidden = true;
    if (authForms) authForms.hidden = false;  // OUR CHANGE: show the normal forms
  }
});

// 7. Friendly error messages for the most common problems.
function showError(error) {
  console.error(error.code, error.message);
  const messages = {
    "auth/unauthorized-domain": "This website's address is not in Firebase → Authentication → Settings → Authorized domains.",
    "auth/operation-not-allowed": "Google sign-in is not enabled in Firebase → Authentication → Sign-in method.",
    "auth/popup-blocked": "The browser blocked the pop-up. Allow pop-ups for this site and try again.",
    "auth/popup-closed-by-user": "The sign-in window was closed before finishing.",
    "auth/invalid-api-key": "The config in firebase-config.js is wrong. Copy it again from the Firebase console."
  };
  if (authMsg) {
    authMsg.textContent = messages[error.code] || "Sign-in failed: " + error.code;
  }
}
