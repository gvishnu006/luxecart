// LuxeCart — Main Entry Point
import './style.css';
import { collections, products } from './data/products.js';
import { createProductCard, initUI } from './modules/ui.js';
import { initCart } from './modules/cart.js';
import {
  initRevealAnimations,
  initCounterAnimation,
  initParticles,
  initCursorGlow,
  initNavScroll,
  initMobileMenu,
  initCountdown,
  initSmoothScroll,
  initPreloader,
  initTiltEffect,
} from './modules/animations.js';

// ---- Render Collections ----
function renderCollections() {
  const grid = document.getElementById('collections-grid');

  collections.forEach((collection) => {
    const card = document.createElement('div');
    card.className = 'collection-card reveal-up';

    card.innerHTML = `
      <img src="${collection.image}" alt="${collection.name}" loading="lazy" />
      <div class="collection-overlay">
        <h3 class="collection-name">${collection.name}</h3>
        <span class="collection-count">${collection.count} Products</span>
      </div>
      <div class="collection-arrow">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>
      </div>
    `;

    grid.appendChild(card);
  });
}

// ---- Render Products ----
function renderProducts() {
  const grid = document.getElementById('products-grid');

  products.forEach((product, i) => {
    const card = createProductCard(product);
    card.style.animationDelay = `${i * 0.08}s`;
    grid.appendChild(card);
  });
}

// ---- Initialize Application ----
async function init() {
  // Show preloader first
  await initPreloader();

  // Render content
  renderCollections();
  renderProducts();

  // Initialize all modules
  initUI();
  initCart();
  initRevealAnimations();
  initCounterAnimation();
  initParticles();
  initCursorGlow();
  initNavScroll();
  initMobileMenu();
  initCountdown();
  initSmoothScroll();

  // Init tilt effect after cards are rendered
  setTimeout(initTiltEffect, 100);

  // Re-init tilt when new cards might appear (after filter)
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      setTimeout(initTiltEffect, 100);
    });
  });

  console.log('✦ LuxeCart initialized');
}

// Start when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
