// Cart Module — LuxeCart
import { showToast } from './ui.js';

let cartItems = [];

export function getCart() {
  return cartItems;
}

export function addToCart(product, quantity = 1, size = null, color = null) {
  const existingIndex = cartItems.findIndex(
    (item) => item.id === product.id && item.size === size && item.color === color
  );

  if (existingIndex >= 0) {
    cartItems[existingIndex].quantity += quantity;
  } else {
    cartItems.push({
      ...product,
      quantity,
      size: size || product.sizes?.[0] || 'One Size',
      color: color || product.colors?.[0] || '#000',
    });
  }

  updateCartUI();
  showToast('success', 'Added to Cart', `${product.name} has been added`);
}

export function removeFromCart(index) {
  const item = cartItems[index];
  cartItems.splice(index, 1);
  updateCartUI();
  showToast('info', 'Removed', `${item.name} removed from cart`);
}

export function updateQuantity(index, delta) {
  cartItems[index].quantity += delta;
  if (cartItems[index].quantity <= 0) {
    removeFromCart(index);
    return;
  }
  updateCartUI();
}

export function updateCartUI() {
  const cartCount = document.getElementById('cart-count');
  const cartItemCount = document.getElementById('cart-item-count');
  const cartBody = document.getElementById('cart-items');
  const cartEmpty = document.getElementById('cart-empty');
  const cartFooter = document.getElementById('cart-footer');
  const cartSubtotal = document.getElementById('cart-subtotal');
  const cartTotal = document.getElementById('cart-total');

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Update badge
  cartCount.textContent = totalItems;
  if (totalItems > 0) {
    cartCount.classList.add('visible');
  } else {
    cartCount.classList.remove('visible');
  }

  cartItemCount.textContent = `(${totalItems})`;

  // Toggle empty state
  if (cartItems.length === 0) {
    cartEmpty.style.display = 'flex';
    cartBody.style.display = 'none';
    cartFooter.style.display = 'none';
  } else {
    cartEmpty.style.display = 'none';
    cartBody.style.display = 'flex';
    cartFooter.style.display = 'block';
  }

  // Render items
  cartBody.innerHTML = '';
  cartItems.forEach((item, index) => {
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.style.animationDelay = `${index * 0.05}s`;
    el.innerHTML = `
      <div class="cart-item-image">
        <img src="${item.image}" alt="${item.name}" loading="lazy" />
      </div>
      <div class="cart-item-details">
        <div>
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-variant">${item.size} · ${item.color ? '●' : ''}</div>
        </div>
        <div class="cart-item-bottom">
          <span class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</span>
          <div class="cart-item-qty">
            <button data-action="minus" data-index="${index}" aria-label="Decrease quantity">−</button>
            <span>${item.quantity}</span>
            <button data-action="plus" data-index="${index}" aria-label="Increase quantity">+</button>
          </div>
        </div>
      </div>
    `;
    cartBody.appendChild(el);
  });

  // Cart qty buttons
  cartBody.querySelectorAll('[data-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.index);
      const action = btn.dataset.action;
      updateQuantity(idx, action === 'plus' ? 1 : -1);
    });
  });

  // Totals
  cartSubtotal.textContent = `$${totalPrice.toFixed(2)}`;
  cartTotal.textContent = `$${totalPrice.toFixed(2)}`;
}

export function openCart() {
  document.getElementById('cart-sidebar').classList.add('active');
  document.getElementById('cart-overlay').classList.add('active');
  document.body.classList.add('no-scroll');
}

export function closeCart() {
  document.getElementById('cart-sidebar').classList.remove('active');
  document.getElementById('cart-overlay').classList.remove('active');
  document.body.classList.remove('no-scroll');
}

export function initCart() {
  document.getElementById('cart-btn').addEventListener('click', openCart);
  document.getElementById('cart-close').addEventListener('click', closeCart);
  document.getElementById('cart-overlay').addEventListener('click', closeCart);
  document.getElementById('checkout-btn').addEventListener('click', () => {
    showToast('success', 'Checkout', 'Proceeding to secure checkout...');
  });
}
