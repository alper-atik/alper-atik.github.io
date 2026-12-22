// =====================================================
// main.js – Code that EVERY page uses
// Loaded on every page with: <script src="js/main.js" defer></script>
// (after products.js, so the products array already exists)
//
// 1. Cart helpers (read, save, add, count)
// 1b. Wishlist (shown as "Favorites") helpers and star text (bonus features)
// 2. Product card builder (used by home, shop, detail and wishlist pages)
// 3. Greeting for a user who logged in with the normal form
// 4. Dark mode
// =====================================================


// ---------- 1. CART HELPERS ----------

// Read the cart from localStorage.
// If nothing is saved yet, start with an empty list [].
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

// Save the cart and update the number in the navigation bar.
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

// Find one product in the products array by its id.
function findProduct(id) {
  return products.find((product) => product.id === id);
}

// Add a product to the cart.
// The cart only keeps the id and the quantity: [{ id: 3, qty: 2 }, ...]
function addToCart(productId, quantity) {
  const cart = getCart();
  const item = cart.find((cartItem) => cartItem.id === productId);

  if (item) {
    item.qty = item.qty + quantity;               // already in the cart: add more
  } else {
    cart.push({ id: productId, qty: quantity });  // new in the cart
  }

  saveCart(cart);
}

// Names of the categories, shown on the detail page
const categoryNames = {
  coffee: "Hot coffee",
  tea: "Tea",
  iced: "Iced drinks",
  beans: "Beans to take home",
  gear: "Coffee gear"
};


// ---------- 1b. WISHLIST HELPERS (bonus) ----------
// On the website this feature is called "Favorites", because it fits a coffee shop better.
// The wishlist is a list of product ids: [3, 11, 17]

function getWishlist() {
  return JSON.parse(localStorage.getItem("wishlist")) || [];
}

function isInWishlist(productId) {
  for (const id of getWishlist()) {
    if (id === productId) return true;
  }
  return false;
}

// Add the product if it is not in the list, remove it if it is
function toggleWishlist(productId) {
  let list = getWishlist();

  if (isInWishlist(productId)) {
    const newList = [];
    for (const id of list) {
      if (id !== productId) newList.push(id);
    }
    list = newList;
  } else {
    list.push(productId);
  }

  localStorage.setItem("wishlist", JSON.stringify(list));
  updateWishCount();

  // On the wishlist page, show the list again (showWishlist is in wishlist.js)
  if (document.querySelector("#wishlistGrid")) {
    showWishlist();
  }
}

// Show the number of favorites next to "Favorites" in the navigation bar
function updateWishCount() {
  const wishCount = document.querySelector("#wishCount");
  if (wishCount) wishCount.textContent = getWishlist().length;
}

// Turns a number of stars into text, e.g. 4 -> "★★★★☆"
function starsText(stars) {
  let text = "";
  for (const i of [1, 2, 3, 4, 5]) {
    if (i <= stars) {
      text = text + "★";
    } else {
      text = text + "☆";
    }
  }
  return text;
}

// Show the total number of items next to "Cart" in the navigation bar.
function updateCartCount() {
  const cartCount = document.querySelector("#cartCount");
  if (!cartCount) return;

  let total = 0;
  for (const item of getCart()) {
    total = total + item.qty;
  }
  cartCount.textContent = total;
}


// ---------- 2. PRODUCT CARD BUILDER ----------

// Builds one product card and gives it back.
// Each page decides where to put the card (append).
function createProductCard(product) {
  const card = document.createElement("article");
  card.classList.add("product-card");

  // The image and the name are a link to the detail page.
  // Before the browser opens the detail page, we save which product was clicked.
  const link = document.createElement("a");
  link.href = "product-detail.html";
  link.addEventListener("click", function () {
    localStorage.setItem("selectedProduct", product.id);
  });

  const img = document.createElement("img");
  img.src = product.image;
  img.alt = product.name;

  const name = document.createElement("h3");
  name.textContent = product.name;

  link.append(img);
  link.append(name);

  // Store rating as stars (bonus)
  const rating = document.createElement("p");
  rating.classList.add("stars");
  rating.textContent = starsText(product.rating);
  rating.title = product.rating + " out of 5 stars";

  // Price and the wishlist heart on one line
  const priceRow = document.createElement("div");
  priceRow.classList.add("price-row");

  const price = document.createElement("p");
  price.classList.add("price");
  price.textContent = product.price + " ₺";

  const heart = document.createElement("button");
  heart.type = "button";
  heart.classList.add("wish-btn");
  if (isInWishlist(product.id)) {
    heart.textContent = "♥";
    heart.title = "Remove from favorites";
  } else {
    heart.textContent = "♡";
    heart.title = "Add to favorites";
  }
  heart.addEventListener("click", function () {
    toggleWishlist(product.id);
    if (isInWishlist(product.id)) {
      heart.textContent = "♥";
      heart.title = "Remove from favorites";
    } else {
      heart.textContent = "♡";
      heart.title = "Add to favorites";
    }
  });

  priceRow.append(price);
  priceRow.append(heart);

  const button = document.createElement("button");
  button.type = "button";
  button.classList.add("btn");
  button.textContent = "Add to Cart";
  button.addEventListener("click", function () {
    addToCart(product.id, 1);
    button.textContent = "Added";
  });

  card.append(link);
  card.append(rating);
  card.append(priceRow);
  card.append(button);
  return card;
}


// ---------- 3. NORMAL LOGIN GREETING ----------
// The normal login form and Google login both save "currentUser" in localStorage.
// Google users are handled by auth.js. Here we show users of the normal form.

const currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (currentUser && currentUser.provider === "local") {
  const greeting = document.querySelector("#greeting");
  const navAccount = document.querySelector("#navAccount");

  if (greeting) greeting.textContent = `Welcome, ${currentUser.name}!`;
  if (navAccount) navAccount.textContent = "Account (" + currentUser.name + ")";
}


// ---------- 4. DARK MODE ----------
// CSS decides how dark mode looks (body.dark in style.css).
// JavaScript only switches the class on and off, and remembers the choice.

const themeBtn = document.querySelector("#themeBtn");

// The button shows the mode you can switch TO
function showThemeButton() {
  if (document.body.classList.contains("dark")) {
    themeBtn.textContent = "Light mode";
  } else {
    themeBtn.textContent = "Dark mode";
  }
}

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

if (themeBtn) {
  showThemeButton();

  themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
      localStorage.setItem("theme", "dark");
    } else {
      localStorage.setItem("theme", "light");
    }
    showThemeButton();
  });
}

// Show the cart and wishlist numbers when any page opens.
updateCartCount();
updateWishCount();
