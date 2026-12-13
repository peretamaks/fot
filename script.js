
/* ==============================
   VIRAZH — MAIN FUNCTIONALITY
============================== */

const products = [
  {
    id: 1,
    name: 'VRAZH Urban Pro',
    category: 'city',
    categoryName: 'Міський велосипед',
    price: 37900,
    oldPrice: null,
    image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=700',
    hit: true,
    sale: false
  },
  {
    id: 2,
    name: 'VRAZH Gravel X',
    category: 'gravel',
    categoryName: 'Гревел',
    price: 42500,
    oldPrice: 45900,
    image: 'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=700',
    hit: true,
    sale: true
  },
  {
    id: 3,
    name: 'VRAZH Trail 7',
    category: 'mtb',
    categoryName: 'Гірський велосипед',
    price: 28900,
    oldPrice: null,
    image: 'https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?w=700',
    hit: false,
    sale: false
  },
  {
    id: 4,
    name: 'VRAZH City Neo',
    category: 'city',
    categoryName: 'Міський велосипед',
    price: 31500,
    oldPrice: 34900,
    image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=700',
    hit: true,
    sale: true
  },
  {
    id: 5,
    name: 'VRAZH Mountain 29',
    category: 'mtb',
    categoryName: 'Гірський велосипед',
    price: 24900,
    oldPrice: null,
    image: 'https://images.unsplash.com/photo-1544191696-15693072a8c7?w=700',
    hit: false,
    sale: false
  },
  {
    id: 6,
    name: 'VRAZH Gravel Race',
    category: 'gravel',
    categoryName: 'Гревел',
    price: 48900,
    oldPrice: 52900,
    image: 'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=700',
    hit: true,
    sale: true
  },
  {
    id: 7,
    name: 'VRAZH E-Bike',
    category: 'ebike',
    categoryName: 'Електровелосипед',
    price: 57900,
    oldPrice: null,
    image: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=700',
    hit: false,
    sale: false
  },
  {
    id: 8,
    name: 'VRAZH Helmet Pro',
    category: 'gear',
    categoryName: 'Екіпірування',
    price: 3200,
    oldPrice: 3900,
    image: 'https://images.unsplash.com/photo-1557803175-2f8c4c39c359?w=700',
    hit: true,
    sale: true
  },
  {
    id: 9,
    name: 'VRAZH Bike Bag',
    category: 'accessories',
    categoryName: 'Аксесуари',
    price: 1800,
    oldPrice: null,
    image: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=700',
    hit: false,
    sale: false
  }
];


/* ==============================
   LOCAL STORAGE
============================== */

function getStorage(key, fallback = []) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

let cart = getStorage('virazh-cart');
let favorites = getStorage('virazh-favorites');

function saveCart() {
  localStorage.setItem('virazh-cart', JSON.stringify(cart));
}

function saveFavorites() {
  localStorage.setItem('virazh-favorites', JSON.stringify(favorites));
}


/* ==============================
   HELPERS
============================== */

function formatPrice(price) {
  return price.toLocaleString('uk-UA') + ' ₴';
}

function getProduct(id) {
  return products.find(product => product.id === Number(id));
}

function getCartCount() {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function getCartTotal() {
  return cart.reduce((sum, item) => {
    const product = getProduct(item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
}


/* ==============================
   TOAST NOTIFICATION
============================== */

function showToast(message) {
  const oldToast = document.querySelector('.toast');

  if (oldToast) oldToast.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 2800);
}


/* ==============================
   HEADER CART COUNTER
============================== */

function updateHeaderCart() {
  document.querySelectorAll('.cart-badge').forEach(badge => {
    badge.textContent = getCartCount();
  });
}


/* ==============================
   PRODUCT CARD
============================== */

function createProductCard(product) {
  const isFavorite = favorites.includes(product.id);

  return `
    <article class="product-card">

      <div class="product-image">

        ${product.sale
          ? '<span class="product-badge">SALE</span>'
          : product.hit
            ? '<span class="product-badge hit">ХІТ</span>'
            : ''
        }

        <button
          class="favorite-btn ${isFavorite ? 'active' : ''}"
          onclick="toggleFavorite(${product.id})"
          aria-label="Додати в обране"
        >
          ${isFavorite ? '♥' : '♡'}
        </button>

        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
        >

      </div>

      <div class="product-info">

        <span class="product-category">
          ${product.categoryName}
        </span>

        <h3 class="product-name">
          ${product.name}
        </h3>

        <div class="product-price">
          ${formatPrice(product.price)}

          ${product.oldPrice
            ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>`
            : ''
          }
        </div>

        <div class="product-bottom">

          <button
            class="add-cart-btn"
            onclick="addToCart(${product.id})"
          >
            До кошика
          </button>

          <button
            class="quick-cart-btn"
            onclick="addToCart(${product.id})"
            aria-label="Додати товар"
          >
            +
          </button>

        </div>

      </div>
    </article>
  `;
}


/* ==============================
   HOME PAGE
============================== */

function renderPopularProducts() {
  const container = document.getElementById('popular-products-grid');

  if (!container) return;

  const popular = products.filter(product =>
    product.hit && ['mtb', 'gravel', 'city'].includes(product.category)
  ).slice(0, 4);

  container.innerHTML = popular
    .map(createProductCard)
    .join('');
}


/* ==============================
   CATALOG
============================== */

let currentCategory = 'all';

function getCatalogProducts() {
  let result = [...products];

  // Category
  if (currentCategory !== 'all') {
    result = result.filter(product =>
      product.category === currentCategory
    );
  }

  // Search
  const search = document.getElementById('search-input');

  if (search && search.value.trim()) {
    const query = search.value.toLowerCase().trim();

    result = result.filter(product =>
      product.name.toLowerCase().includes(query) ||
      product.categoryName.toLowerCase().includes(query)
    );
  }

  // Sale filter
  const saleFilter = document.getElementById('filter-sale');

  if (saleFilter && saleFilter.checked) {
    result = result.filter(product => product.sale);
  }

  // Hit filter
  const hitFilter = document.getElementById('filter-hit');

  if (hitFilter && hitFilter.checked) {
    result = result.filter(product => product.hit);
  }

  // Price filter
  const priceFilter = document.querySelector(
    'input[name="price-range"]:checked'
  );

  if (priceFilter) {
    const value = priceFilter.value;

    if (value === 'under-25000') {
      result = result.filter(product => product.price < 25000);
    }

    if (value === '25000-45000') {
      result = result.filter(product =>
        product.price >= 25000 && product.price <= 45000
      );
    }

    if (value === 'over-45000') {
      result = result.filter(product => product.price > 45000);
    }
  }

  // Sorting
  const sortSelect = document.getElementById('sort-select');

  if (sortSelect) {
    if (sortSelect.value === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    }

    if (sortSelect.value === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    }

    if (sortSelect.value === 'popular') {
      result.sort((a, b) => Number(b.hit) - Number(a.hit));
    }
  }

  return result;
}


function renderCatalog() {
  const container = document.getElementById('catalog-grid');

  if (!container) return;

  const result = getCatalogProducts();

  container.innerHTML = result.length
    ? result.map(createProductCard).join('')
    : `
      <div class="empty-cart">
        <h3>Товарів не знайдено</h3>
        <p>Спробуйте змінити параметри пошуку.</p>
      </div>
    `;

  const count = document.getElementById('results-count');

  if (count) {
    count.textContent = `Знайдено: ${result.length} товарів`;
  }
}


/* ==============================
   CATEGORY FILTERS
============================== */

function initCategoryFilters() {
  const buttons = document.querySelectorAll('.filter-pill');

  if (!buttons.length) return;

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      buttons.forEach(item => item.classList.remove('active'));

      button.classList.add('active');

      currentCategory = button.dataset.cat;

      renderCatalog();
    });
  });

  // Read category from URL
  const params = new URLSearchParams(window.location.search);

  const category = params.get('cat');

  if (category) {
    const matchingButton = [...buttons].find(button =>
      button.dataset.cat === category
    );

    if (matchingButton) {
      matchingButton.click();
    }
  }
}


/* ==============================
   CATALOG EVENT LISTENERS
============================== */

function initCatalogFilters() {
  const search = document.getElementById('search-input');
  const sort = document.getElementById('sort-select');

  if (search) {
    search.addEventListener('input', renderCatalog);
  }

  if (sort) {
    sort.addEventListener('change', renderCatalog);
  }

  document.getElementById('filter-sale')
    ?.addEventListener('change', renderCatalog);

  document.getElementById('filter-hit')
    ?.addEventListener('change', renderCatalog);

  document.querySelectorAll('input[name="price-range"]')
    .forEach(input => {
      input.addEventListener('change', renderCatalog);
    });

  // Sale link
  const params = new URLSearchParams(window.location.search);

  if (params.get('sale') === '1') {
    const sale = document.getElementById('filter-sale');

    if (sale) {
      sale.checked = true;
    }
  }
}


/* ==============================
   FAVORITES
============================== */

function toggleFavorite(id) {
  id = Number(id);

  if (favorites.includes(id)) {
    favorites = favorites.filter(item => item !== id);
    showToast('Видалено з обраного');
  } else {
    favorites.push(id);
    showToast('Додано до обраного ♥');
  }

  saveFavorites();

  renderPopularProducts();
  renderCatalog();
}


/* ==============================
   ADD TO CART
============================== */

function addToCart(id) {
  id = Number(id);

  const product = getProduct(id);

  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: id,
      quantity: 1
    });
  }

  saveCart();
  updateHeaderCart();

  showToast(`${product.name} додано до кошика`);
}


/* ==============================
   CART PAGE
============================== */

function renderCart() {
  const container = document.getElementById('cart-items-container');

  if (!container) return;

  if (!cart.length) {
    container.innerHTML = `
      <div class="empty-cart">
        <h3>Ваш кошик порожній</h3>
        <p>Саме час знайти велосипед для нових пригод.</p>
        <a href="catalog.html" class="btn-primary">
          Перейти до каталогу →
        </a>
      </div>
    `;

    updateCartSummary();
    return;
  }

  container.innerHTML = cart.map(item => {
    const product = getProduct(item.id);

    if (!product) return '';

    return `
      <div class="cart-item">

        <img src="${product.image}" alt="${product.name}">

        <div>
          <h4>${product.name}</h4>

          <div class="cart-item-price">
            ${formatPrice(product.price)}
          </div>

          <div class="quantity-control">

            <button onclick="changeQuantity(${product.id}, -1)">
              −
            </button>

            <span>${item.quantity}</span>

            <button onclick="changeQuantity(${product.id}, 1)">
              +
            </button>

          </div>

          <button
            class="remove-item"
            onclick="removeFromCart(${product.id})"
          >
            Видалити товар
          </button>
        </div>

        <div class="cart-item-price">
          ${formatPrice(product.price * item.quantity)}
        </div>

      </div>
    `;
  }).join('');

  updateCartSummary();
}


/* ==============================
   CHANGE QUANTITY
============================== */

function changeQuantity(id, amount) {
  const item = cart.find(item => item.id === Number(id));

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(item => item.id !== Number(id));
  }

  saveCart();
  renderCart();
  updateHeaderCart();
}


/* ==============================
   REMOVE FROM CART
============================== */

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== Number(id));

  saveCart();
  renderCart();
  updateHeaderCart();

  showToast('Товар видалено з кошика');
}


/* ==============================
   CART TOTAL
============================== */

function updateCartSummary() {
  const count = document.getElementById('summary-count');
  const subtotal = document.getElementById('summary-subtotal');
  const total = document.getElementById('summary-total');

  if (count) {
    count.textContent = getCartCount();
  }

  if (subtotal) {
    subtotal.textContent = formatPrice(getCartTotal());
  }

  if (total) {
    total.textContent = formatPrice(getCartTotal());
  }
}


/* ==============================
   CHECKOUT
============================== */

function submitOrder(event) {
  event.preventDefault();

  if (!cart.length) {
    showToast('Ваш кошик порожній');
    return;
  }

  const name = document.getElementById('cust-name').value.trim();
  const phone = document.getElementById('cust-phone').value.trim();
  const delivery = document.getElementById('cust-delivery').value;

  if (!name || !phone) {
    showToast('Заповніть усі обов’язкові поля');
    return;
  }

  const order = {
    orderNumber: Date.now(),
    customer: name,
    phone: phone,
    delivery: delivery,
    items: cart,
    total: getCartTotal(),
    date: new Date().toISOString()
  };

  // Demo: save order locally
  const orders = getStorage('virazh-orders');

  orders.push(order);

  localStorage.setItem('virazh-orders', JSON.stringify(orders));

  cart = [];

  saveCart();

  renderCart();
  updateHeaderCart();

  event.target.reset();

  showToast('Дякуємо! Замовлення оформлено.');
}


/* ==============================
   NEWSLETTER
============================== */

function initNewsletter() {
  const forms = document.querySelectorAll('.newsletter-form');

  forms.forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();

      const input = form.querySelector('input[type="email"]');

      if (!input || !input.checkValidity()) {
        input?.reportValidity();
        return;
      }

      showToast('Дякуємо за підписку!');

      form.reset();
    });
  });
}


/* ==============================
   INITIALIZATION
============================== */

document.addEventListener('DOMContentLoaded', () => {

  renderPopularProducts();

  initCategoryFilters();
  initCatalogFilters();

  renderCatalog();
  renderCart();

  updateHeaderCart();

  initNewsletter();

});
