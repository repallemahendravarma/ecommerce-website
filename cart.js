export function createCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  function save() {
    localStorage.setItem("cart", JSON.stringify(cart));
  }

  return {
    add(product) {
      cart.push(product);
      save();
    },

    remove(id) {
      cart = cart.filter((item) => item.id !== id);
      save();
    },

    get() {
      return cart;
    },

    total() {
      return cart.reduce((sum, item) => sum + item.price, 0);
    },

    count() {
      return cart.length;
    },
  };
}
