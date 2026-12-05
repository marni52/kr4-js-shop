// Корзина: хранится в localStorage как массив { id, quantity }.

const CART_KEY = 'shop-cart';

function getCart() {
  const savedCart = localStorage.getItem(CART_KEY);

  if (!savedCart) {
    return [];
  }

  // Если в хранилище испорченные данные, начинаем с пустой корзины.
  try {
    return JSON.parse(savedCart);
  } catch (error) {
    console.warn('Не удалось прочитать корзину:', error);
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function addToCart(productId) {
  const cart = getCart();
  const cartItem = cart.find((item) => item.id === productId);

  if (cartItem) {
    cartItem.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }

  saveCart(cart);
  updateCartCounter();
}

function removeFromCart(productId) {
  const cart = getCart().filter((item) => item.id !== productId);
  saveCart(cart);
  updateCartCounter();
}

function changeQuantity(productId, delta) {
  const cart = getCart();
  const cartItem = cart.find((item) => item.id === productId);

  if (!cartItem) {
    return;
  }

  cartItem.quantity += delta;

  // Количество 0 — убираем товар из корзины.
  if (cartItem.quantity <= 0) {
    removeFromCart(productId);
    return;
  }

  saveCart(cart);
  updateCartCounter();
}

function countCartItems(cart) {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

// Сумма с учётом скидки каждого товара.
function calculateCartTotal(cart) {
  return cart.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.id);

    if (!product) {
      return sum;
    }

    const finalPrice = product.price - product.price * product.discountPercent / 100;
    return sum + finalPrice * item.quantity;
  }, 0);
}

function updateCartCounter() {
  const counters = document.querySelectorAll('.cart-counter');
  const count = countCartItems(getCart());

  counters.forEach((counter) => {
    counter.textContent = String(count);
  });
}

// ---------- страница cart.html ----------

const cartList = document.querySelector('[data-cart-list]');
const cartTotal = document.querySelector('.cart-total');
const cartEmpty = document.querySelector('.cart-empty');
const clearCartButton = document.querySelector('#clear-cart');

function createCartRow(product, quantity) {
  const row = document.createElement('li');
  row.classList.add('cart-item');

  const title = document.createElement('span');
  title.classList.add('cart-item__title');
  title.textContent = product.title;

  const controls = document.createElement('div');
  controls.classList.add('cart-item__controls');

  const minusButton = document.createElement('button');
  minusButton.type = 'button';
  minusButton.classList.add('button', 'button--secondary');
  minusButton.textContent = '−';
  minusButton.dataset.action = 'decrease';
  minusButton.dataset.productId = String(product.id);
  minusButton.setAttribute('aria-label', `Уменьшить количество: ${product.title}`);

  const amount = document.createElement('span');
  amount.classList.add('cart-item__quantity');
  amount.textContent = String(quantity);

  const plusButton = document.createElement('button');
  plusButton.type = 'button';
  plusButton.classList.add('button', 'button--secondary');
  plusButton.textContent = '+';
  plusButton.dataset.action = 'increase';
  plusButton.dataset.productId = String(product.id);
  plusButton.setAttribute('aria-label', `Увеличить количество: ${product.title}`);

  const removeButton = document.createElement('button');
  removeButton.type = 'button';
  removeButton.classList.add('button', 'button--secondary');
  removeButton.textContent = 'Удалить';
  removeButton.dataset.action = 'remove';
  removeButton.dataset.productId = String(product.id);

  controls.append(minusButton, amount, plusButton, removeButton);
  row.append(title, controls);

  return row;
}

function renderCart() {
  const cart = getCart();
  cartList.textContent = '';

  cart.forEach((item) => {
    const product = products.find((p) => p.id === item.id);

    if (product) {
      cartList.append(createCartRow(product, item.quantity));
    }
  });

  cartEmpty.hidden = cart.length > 0;
  clearCartButton.hidden = cart.length === 0;
  cartTotal.textContent = `Итого: ${Math.round(calculateCartTotal(cart)).toLocaleString('ru-RU')} руб.`;
}

if (cartList) {
  cartList.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');

    if (!button) {
      return;
    }

    const productId = Number(button.dataset.productId);

    if (button.dataset.action === 'increase') {
      changeQuantity(productId, 1);
    }

    if (button.dataset.action === 'decrease') {
      changeQuantity(productId, -1);
    }

    if (button.dataset.action === 'remove') {
      removeFromCart(productId);
    }

    renderCart();
  });

  clearCartButton.addEventListener('click', () => {
    saveCart([]);
    updateCartCounter();
    renderCart();
  });

  renderCart();
}

updateCartCounter();
