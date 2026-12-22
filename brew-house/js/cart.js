// =====================================================
// cart.js – Only for cart.html
// Shows the cart as a table. The user can change the quantity
// or remove a product. The total is calculated again every time.
// The cart is saved in localStorage (see getCart and saveCart in main.js).
// =====================================================

const cartBody = document.querySelector("#cartBody");
const cartTotal = document.querySelector("#cartTotal");
const cartBox = document.querySelector("#cartBox");
const emptyMsg = document.querySelector("#emptyMsg");

function showCart() {
  const cart = getCart();

  // Empty cart: show a message and hide the table
  if (cart.length === 0) {
    cartBox.hidden = true;
    emptyMsg.hidden = false;
    return;
  }

  cartBox.hidden = false;
  emptyMsg.hidden = true;
  cartBody.textContent = "";   // remove the old rows

  let total = 0;

  for (const item of cart) {
    const product = findProduct(item.id);
    const subtotal = product.price * item.qty;
    total = total + subtotal;

    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = product.name;

    const priceCell = document.createElement("td");
    priceCell.textContent = product.price + " ₺";

    // Quantity box: changing it updates the cart
    const qtyCell = document.createElement("td");
    const qtyInput = document.createElement("input");
    qtyInput.type = "number";
    qtyInput.min = "1";
    qtyInput.max = "10";
    qtyInput.value = item.qty;
    qtyInput.classList.add("qty-input");
    qtyInput.addEventListener("change", function () {
      changeQuantity(item.id, Number(qtyInput.value));
    });
    qtyCell.append(qtyInput);

    const subtotalCell = document.createElement("td");
    subtotalCell.textContent = subtotal + " ₺";

    // Remove button
    const removeCell = document.createElement("td");
    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.classList.add("btn");
    removeBtn.classList.add("secondary");
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", function () {
      removeFromCart(item.id);
    });
    removeCell.append(removeBtn);

    row.append(nameCell);
    row.append(priceCell);
    row.append(qtyCell);
    row.append(subtotalCell);
    row.append(removeCell);
    cartBody.append(row);
  }

  cartTotal.textContent = total + " ₺";
}

// Change the quantity of one product (from 1 to 10)
function changeQuantity(productId, newQty) {
  if (newQty < 1) newQty = 1;
  if (newQty > 10) newQty = 10;

  const cart = getCart();
  const item = cart.find((cartItem) => cartItem.id === productId);
  item.qty = newQty;

  saveCart(cart);
  showCart();
}

// Remove one product: we build a new list without it
function removeFromCart(productId) {
  const newCart = [];
  for (const item of getCart()) {
    if (item.id !== productId) {
      newCart.push(item);
    }
  }

  saveCart(newCart);
  showCart();
}

// ---------- ORDER ----------
// The order is only a practice: we check the login, show a message
// and empty the cart. (A real shop needs a server and a payment system.)
const orderForm = document.querySelector("#orderForm");
const orderMsg = document.querySelector("#orderMsg");

orderForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const user = JSON.parse(localStorage.getItem("currentUser"));
  if (!user) {
    orderMsg.innerHTML = 'Please <a href="account.html">log in</a> before you order.';
    return;
  }

  const delivery = orderForm.querySelector('input[name="delivery"]:checked').value;

  // Empty the cart and hide the table
  saveCart([]);
  showCart();
  emptyMsg.hidden = true;

  const thanksMsg = document.querySelector("#thanksMsg");
  if (delivery === "pickup") {
    thanksMsg.textContent = `Thank you, ${user.name}! Your order will be ready at our café in 15 minutes.`;
  } else {
    thanksMsg.textContent = `Thank you, ${user.name}! Your order will be delivered to your home.`;
  }
});

// Show the cart when the page opens
showCart();
