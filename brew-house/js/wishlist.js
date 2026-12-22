// =====================================================
// wishlist.js – Only for wishlist.html (bonus feature)
// On the website the page is called "Favorites".
// Shows the products the user saved with the heart button.
// The list of ids is kept in localStorage ("wishlist", see main.js).
// =====================================================

const wishlistGrid = document.querySelector("#wishlistGrid");
const wishEmpty = document.querySelector("#wishEmpty");

function showWishlist() {
  const list = getWishlist();

  wishlistGrid.textContent = "";   // remove the old cards
  wishEmpty.hidden = list.length !== 0;

  for (const id of list) {
    const product = findProduct(id);
    if (product) {
      wishlistGrid.append(createProductCard(product));
    }
  }
}

// main.js calls showWishlist() again when a heart is clicked on this page
showWishlist();
