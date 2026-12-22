// =====================================================
// detail.js – Only for product-detail.html
// The shop saved the id of the clicked product in localStorage
// ("selectedProduct"). Here we read it and show that product.
// =====================================================

const productBox = document.querySelector("#productBox");
const relatedBox = document.querySelector("#relatedBox");
const noProduct = document.querySelector("#noProduct");

// localStorage keeps text, so we convert the id to a number
const selectedId = Number(localStorage.getItem("selectedProduct"));
const product = findProduct(selectedId);

if (!product) {
  // No product chosen (or a wrong id): show a message instead
  productBox.hidden = true;
  relatedBox.hidden = true;
  noProduct.hidden = false;
} else {
  showProduct();
  showRelated();
}

// ---------- 1. Show the product ----------
function showProduct() {
  document.title = product.name + " – Brew House";

  const img = document.querySelector("#detailImg");
  img.src = product.image;
  img.alt = product.name;

  document.querySelector("#detailCategory").textContent = categoryNames[product.category];
  document.querySelector("#detailName").textContent = product.name;
  document.querySelector("#detailStars").textContent =
    starsText(product.rating) + "  Store rating: " + product.rating + " / 5";
  document.querySelector("#detailDescription").textContent = product.description;
  document.querySelector("#detailPrice").textContent = product.price + " ₺";
}

// ---------- 2. Add to cart with a quantity ----------
const qtyInput = document.querySelector("#qtyInput");
const detailAddBtn = document.querySelector("#detailAddBtn");
const detailMsg = document.querySelector("#detailMsg");

detailAddBtn.addEventListener("click", function () {
  const qty = Number(qtyInput.value);   // .value is text

  if (qty < 1 || qty > 10) {
    detailMsg.textContent = "Please choose a quantity from 1 to 10.";
    return;
  }

  addToCart(product.id, qty);
  detailMsg.textContent = `${qty} x ${product.name} added to your cart.`;
});

// ---------- 3. Favorites (wishlist) button (bonus) ----------
const detailWishBtn = document.querySelector("#detailWishBtn");

function showWishButton() {
  if (isInWishlist(product.id)) {
    detailWishBtn.textContent = "♥ In your favorites";
  } else {
    detailWishBtn.textContent = "♡ Add to favorites";
  }
}

detailWishBtn.addEventListener("click", function () {
  toggleWishlist(product.id);
  showWishButton();
});

// ---------- 4. User rating (bonus) ----------
// All ratings of this browser are kept in one object: { "3": 5, "11": 4 }
const rateStars = document.querySelector("#rateStars");
const rateMsg = document.querySelector("#rateMsg");

function getRatings() {
  return JSON.parse(localStorage.getItem("ratings")) || {};
}

// Make 5 star buttons. Stars up to the user's rating are full (★).
function showRating() {
  const myRating = getRatings()[product.id] || 0;
  rateStars.textContent = "";

  for (const value of [1, 2, 3, 4, 5]) {
    const star = document.createElement("button");
    star.type = "button";
    star.classList.add("star-btn");
    star.title = value + " star(s)";
    if (value <= myRating) {
      star.textContent = "★";
    } else {
      star.textContent = "☆";
    }

    star.addEventListener("click", function () {
      const ratings = getRatings();
      ratings[product.id] = value;
      localStorage.setItem("ratings", JSON.stringify(ratings));
      showRating();
    });

    rateStars.append(star);
  }

  if (myRating === 0) {
    rateMsg.textContent = "Click a star to rate this product.";
  } else {
    rateMsg.textContent = `You gave ${myRating} out of 5 stars. Thank you!`;
  }
}

// ---------- 5. Related products: same category, max 4 ----------
function showRelated() {
  const relatedList = document.querySelector("#relatedList");
  let count = 0;

  for (const other of products) {
    if (other.category === product.category && other.id !== product.id && count < 4) {
      relatedList.append(createProductCard(other));
      count++;
    }
  }

  // Some categories have only 2 products: then we also show featured ones
  for (const other of products) {
    if (other.featured && other.category !== product.category && count < 4) {
      relatedList.append(createProductCard(other));
      count++;
    }
  }
}

// Show the wishlist button and the rating stars when a product is open
if (product) {
  showWishButton();
  showRating();
}
