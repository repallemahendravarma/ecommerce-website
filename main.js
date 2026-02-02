import { fetchProducts } from "./api.js";
import { createCart } from "./cart.js";
import { renderProducts, renderCart } from "./ui.js";

const cart = createCart();
let products = [];

async function init() {
  products = await fetchProducts();

  renderProducts(products, addToCart);
  renderCart(cart, removeFromCart);
}

function addToCart(id) {
  const product = products.find((p) => p.id === id);
  cart.add(product);
  renderCart(cart, removeFromCart);
}

function removeFromCart(id) {
  cart.remove(id);
  renderCart(cart, removeFromCart);
}

/*  CATEGORY FILTER LOGIC */
document.getElementById("rating-filters").addEventListener("click", (e) => {
  if (e.target.tagName !== "BUTTON") return;

  // Remove active class from all buttons
  document
    .querySelectorAll("#rating-filters .filter-btn")
    .forEach((btn) => btn.classList.remove("active"));

  // Add active class to clicked button
  e.target.classList.add("active");

  const rate = e.target.dataset.rate;
  let filteredProducts = [];

  if (rate === "all") {
    filteredProducts = products;
  } else if (rate === "4") {
    filteredProducts = products.filter((p) => p.rating.rate >= 4);
  } else if (rate === "3") {
    filteredProducts = products.filter(
      (p) => p.rating.rate >= 3 && p.rating.rate < 4,
    );
  } else if (rate === "2") {
    filteredProducts = products.filter((p) => p.rating.rate < 3);
  }

  renderProducts(filteredProducts, addToCart);
});

/* CHECKOUT */
document.getElementById("checkout-btn").addEventListener("click", () => {
  try {
    if (cart.count() === 0) {
      throw new Error("Cart is empty");
    }
    alert("Order placed successfully 🎉");
    localStorage.clear();
    location.reload();
  } catch (e) {
    alert(e.message);
  }
});

init();
