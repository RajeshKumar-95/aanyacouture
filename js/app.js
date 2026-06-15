// Shared App Logic
document.addEventListener('DOMContentLoaded', () => {
  renderNavbar();
  renderFooter();
  // Ensure we call updateCartBadge from cart.js after navbar is inserted
  if (typeof updateCartBadge === 'function') {
    setTimeout(updateCartBadge, 100); 
  }
});

function renderNavbar() {
  const navContainer = document.getElementById('navbar-container');
  if (!navContainer) return;

  navContainer.innerHTML = `
    <nav class="navbar fade-in">
      <div class="container nav-container">
        <a href="index.html" class="brand-logo">Aanya Couture</a>
        <ul class="nav-links">
          <li><a href="index.html">Home</a></li>
          <li><a href="shop.html">Shop Collection</a></li>
          <li><a href="about.html">Our Story</a></li>
          <li><a href="contact.html">Contact</a></li>
        </ul>
        <div class="nav-icons">
          <a href="cart.html" class="cart-icon" aria-label="Shopping Cart">
             🛒 <span id="cart-badge" class="cart-count" style="display:none;">0</span>
          </a>
        </div>
      </div>
    </nav>
  `;
}

function renderFooter() {
  const footerContainer = document.getElementById('footer-container');
  if (!footerContainer) return;

  footerContainer.innerHTML = `
    <footer class="footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-col">
            <h4>Aanya Couture</h4>
            <p style="color: #bbb; max-width: 250px;">Elevating Indian Ethnic fashion with premium fabrics, exquisite artisanship, and modern silhouettes.</p>
          </div>
          <div class="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="shop.html">Shop All</a></li>
              <li><a href="#">Sarees</a></li>
              <li><a href="#">Lehengas</a></li>
              <li><a href="#">Kurtas</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Support</h4>
            <ul>
              <li><a href="contact.html">Contact Us</a></li>
              <li><a href="#">Shipping Policy</a></li>
              <li><a href="#">Returns & Exchanges</a></li>
              <li><a href="#">Size Guide</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2026 Aanya Couture. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  `;
}

function createProductCard(product) {
  return `
    <div class="product-card" onclick="window.location.href='product.html?id=${product.id}'">
      <div class="product-img-wrapper">
        <img src="${product.image}" loading="lazy" alt="${product.name}">
      </div>
      <div class="product-info">
        <h3 class="product-title">${product.name}</h3>
        <div class="product-price">₹${product.price.toLocaleString('en-IN')}</div>
        <button class="btn btn-outline" onclick="event.stopPropagation(); addToCart(${product.id})">Add to Cart</button>
      </div>
    </div>
  `;
}
