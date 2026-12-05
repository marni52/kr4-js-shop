# Контрольная работа №4

Тема: «JavaScript: интерактивность, DOM, события, формы и валидация».

## Основа проекта

Проект `kr4-js-shop` создан на основе проекта `kr3-responsive-shop`.

В качестве основы используется адаптивная версия HTML/CSS-интернет-магазина из контрольной работы №3.

## Практическая работа №15

Выполнено:
- создан отдельный репозиторий `kr4-js-shop`;
- перенесена основа интернет-магазина из КР №3;
- создан файл `js/data.js` с объектом товара;
- создан файл `js/main.js`;
- старая логика модального окна перенесена в `js/modal.js`;
- JavaScript подключён через `defer`;
- написаны функции `formatPrice`, `calculateDiscount`, `calculateFinalPrice`, `getProductStatus`, `createProductSummary`;
- результат выведен в консоль;
- результат выведен на главную страницу через `textContent`.

## Принцип безопасного вывода данных

Для вывода пользовательских данных и данных, которые в будущем могут прийти из формы, `localStorage` или API, используется `textContent`, а не `innerHTML`. `innerHTML` разбирает строку как HTML, поэтому строка вида `<img src=x onerror=alert(1)>` выполнит код. `textContent` выводит такую строку просто как текст.

## Практическая работа №16

Выполнено:
- один объект товара заменён массивом `products` из 8 товаров магазина;
- у каждого товара есть `id`, `title`, `category`, `price`, `discountPercent`, `rating`, `isAvailable`;
- написаны функции `getProductTitles`, `getAvailableProducts`, `searchProducts`, `filterProductsByCategory`, `sortProductsByPrice`, `findProductById`, `calculateTotalPrice`, `countAvailableProducts`, `calculateAveragePrice`, `getPreparedProducts`;
- работа функций проверена через консоль (`console.log`, `console.table`);
- краткий результат выведен на главную страницу через `textContent`.

Использованные методы массивов: `map`, `filter`, `find`, `sort`, `reduce`.
