// Cart Logic using LocalStorage
let cart = JSON.parse(localStorage.getItem('aanya_cart')) || [];

function saveCart() {
  localStorage.setItem('aanya_cart', JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(productId, quantity = 1) {
  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ id: productId, quantity: quantity });
  }
  saveCart();
  alert('Item added to cart!');
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  // Optional: Add a callback here to refresh the cart page when an item is removed
  if (typeof renderCart === 'function') {
    renderCart();
  }
}

function updateQuantity(productId, newQuantity) {
  if (newQuantity < 1) return;
  const item = cart.find(item => item.id === productId);
  if (item) {
    item.quantity = newQuantity;
    saveCart();
    if (typeof renderCart === 'function') {
      renderCart();
    }
  }
}

function getCartItems() {
  // map cart logic with real product details
  return cart.map(cartItem => {
    const product = getProductById(cartItem.id);
    return {
      ...product,
      quantity: cartItem.quantity
    };
  }).filter(item => item.name); // Filter out any invalid items
}

function getCartTotal() {
  const items = getCartItems();
  return items.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function updateCartBadge() {
  const badge = document.getElementById('cart-badge');
  if (badge) {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    badge.textContent = totalItems;
    badge.style.display = totalItems > 0 ? 'inline-block' : 'none';
  }
}

function clearCart() {
  cart = [];
  saveCart();
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
});
