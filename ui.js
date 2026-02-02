export function renderProducts(products, onAdd) {
  const container = document.getElementById("products");

  container.innerHTML = products
    .map(
      (product) => `
    <div class="product">
      <img src="${product.image}" alt="${product.title}" />
      <h4>${product.title}</h4>
      <div class="rating">
        ${generateStars(product.rating.rate)} (${product.rating.count})
      </div>
      <p class="price">₹${product.price}</p>
      <button data-id="${product.id}">Add to Cart</button>
    </div>
  `,
    )
    .join("");

  container.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      const id = Number(e.target.dataset.id);
      onAdd(id);
    }
  });
}

function generateStars(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  let stars = "";

  for (let i = 0; i < fullStars; i++) {
    stars += '<i class="fas fa-star"></i>';
  }

  if (hasHalfStar) {
    stars += '<i class="fas fa-star-half-alt"></i>';
  }

  const emptyStars = 5 - Math.ceil(rating);
  for (let i = 0; i < emptyStars; i++) {
    stars += '<i class="far fa-star"></i>';
  }

  return stars;
}

export function renderCart(cart, onRemove) {
  const list = document.getElementById("cart-items");
  const totalEl = document.getElementById("total");
  const countEl = document.getElementById("cart-count");

  list.innerHTML = cart
    .get()
    .map(
      (item) => `
    <li>
      <span>${item.title.slice(0, 30)}...</span>
      <span>₹${item.price}</span>
      <button data-id="${item.id}">❌</button>
    </li>
  `,
    )
    .join("");

  totalEl.textContent = `Total: ₹${cart.total().toFixed(2)}`;
  countEl.textContent = cart.count();

  list.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      onRemove(Number(e.target.dataset.id));
    }
  });
}
