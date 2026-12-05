// Массив товаров магазина цифровой техники.
// category: audio — аудио, input — клавиатуры и мыши, accessories — аксессуары.
const products = [
  {
    id: 1,
    title: 'Беспроводные наушники',
    category: 'audio',
    price: 5990,
    discountPercent: 15,
    rating: 4.7,
    isAvailable: true,
    image: 'images/headphones-480.jpg',
    description: 'Bluetooth 5.3, активное шумоподавление, до 30 часов работы.'
  },
  {
    id: 2,
    title: 'Портативная колонка',
    category: 'audio',
    price: 3200,
    discountPercent: 0,
    rating: 4.3,
    isAvailable: true,
    image: 'images/product-placeholder.svg',
    description: 'Защита от воды IPX7, мощность 20 Вт, до 12 часов работы.'
  },
  {
    id: 3,
    title: 'Механическая клавиатура',
    category: 'input',
    price: 6500,
    discountPercent: 0,
    rating: 4.8,
    isAvailable: true,
    image: 'images/product-placeholder.svg',
    description: 'Компактная раскладка 75%, подсветка, переключатели Red.'
  },
  {
    id: 4,
    title: 'Игровая мышь',
    category: 'input',
    price: 2790,
    discountPercent: 10,
    rating: 4.5,
    isAvailable: false,
    image: 'images/product-placeholder.svg',
    description: 'Датчик 16000 DPI, шесть программируемых кнопок.'
  },
  {
    id: 5,
    title: 'Внешний аккумулятор',
    category: 'accessories',
    price: 1990,
    discountPercent: 0,
    rating: 4.2,
    isAvailable: true,
    image: 'images/product-placeholder.svg',
    description: 'Ёмкость 10000 мА·ч, быстрая зарядка, два выхода USB.'
  },
  {
    id: 6,
    title: 'Веб-камера Full HD',
    category: 'accessories',
    price: 3490,
    discountPercent: 20,
    rating: 4.1,
    isAvailable: true,
    image: 'images/product-placeholder.svg',
    description: 'Разрешение 1080p, встроенный микрофон, крепление на монитор.'
  },
  {
    id: 7,
    title: 'Проводные наушники-вкладыши',
    category: 'audio',
    price: 990,
    discountPercent: 0,
    rating: 3.9,
    isAvailable: true,
    image: 'images/product-placeholder.svg',
    description: 'Лёгкие наушники с микрофоном и кабелем 3,5 мм.'
  },
  {
    id: 8,
    title: 'Коврик для мыши XL',
    category: 'accessories',
    price: 890,
    discountPercent: 5,
    rating: 4.6,
    isAvailable: false,
    image: 'images/product-placeholder.svg',
    description: 'Размер 90×40 см, прорезиненное основание.'
  }
];
