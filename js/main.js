console.log('Файл main.js подключён');
console.table(product);

// Возвращает цену в виде строки с валютой.
function formatPrice(price) {
  return `${price} руб.`;
}

// Размер скидки в рублях.
function calculateDiscount(price, discountPercent) {
  return price * discountPercent / 100;
}

// Цена после скидки.
function calculateFinalPrice(price, discountPercent) {
  const discountValue = calculateDiscount(price, discountPercent);
  return price - discountValue;
}

function getProductStatus(product) {
  if (product.isAvailable) {
    return 'В наличии';
  }

  return 'Нет в наличии';
}

// Краткое описание товара одной строкой.
function createProductSummary(product) {
  const finalPrice = calculateFinalPrice(product.price, product.discountPercent);
  const status = getProductStatus(product);

  return `${product.title}: ${formatPrice(finalPrice)}. Статус: ${status}.`;
}

console.log(formatPrice(product.price));
console.log(calculateDiscount(product.price, product.discountPercent));
console.log(calculateFinalPrice(product.price, product.discountPercent));
console.log(getProductStatus(product));

const productSummary = createProductSummary(product);
console.log(productSummary);

const messageElement = document.querySelector('.js-message');
const productOutputElement = document.querySelector('.product-output');

// Проверка нужна, потому что main.js подключён на нескольких страницах.
if (messageElement) {
  messageElement.textContent = 'JavaScript подключён корректно.';
}

if (productOutputElement) {
  productOutputElement.textContent = productSummary;

  // Пример небезопасного вывода (для проверки, в проекте не используется):
  // productOutputElement.innerHTML = '<img src=x onerror=alert(1)>';
}
