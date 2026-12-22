// =====================================================
// shop.js – Only for shop.html
// Shows the products and filters them by name, category and price.
// Every time the user types or changes a filter, the list is built again
// (no page refresh).
// =====================================================

const searchInput = document.querySelector("#searchInput");
const categoryFilter = document.querySelector("#categoryFilter");
const priceFilter = document.querySelector("#priceFilter");
const priceValue = document.querySelector("#priceValue");
const productGrid = document.querySelector("#productGrid");
const noResults = document.querySelector("#noResults");

function showProducts() {
  // 1. Read the filters
  // toLowerCase() makes the text small letters, so "latte" also finds "Latte".
  // (A string method like .trim() and .includes() from Lecture 6.)
  const searchText = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const maxPrice = Number(priceFilter.value);   // .value is text, so we convert it

  priceValue.textContent = maxPrice + " ₺";

  // 2. Remove the old cards
  productGrid.textContent = "";

  // 3. Add a card for every product that matches ALL filters
  let found = 0;
  for (const product of products) {
    const nameOk = product.name.toLowerCase().includes(searchText);
    const categoryOk = category === "all" || product.category === category;
    const priceOk = product.price <= maxPrice;

    if (nameOk && categoryOk && priceOk) {
      productGrid.append(createProductCard(product));
      found++;
    }
  }

  // 4. Show a message when nothing matches
  noResults.hidden = found !== 0;
}

// Run again on every change ("input" fires on every key or slider move)
searchInput.addEventListener("input", showProducts);
categoryFilter.addEventListener("change", showProducts);
priceFilter.addEventListener("input", showProducts);

// Show all products when the page opens
showProducts();
