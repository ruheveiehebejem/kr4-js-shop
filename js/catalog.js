
const productsContainer = document.querySelector('[data-products-container]');
const searchInput = document.querySelector('#catalog-search');
const categoryFilter = document.querySelector('#category-filter');
const sortSelect = document.querySelector('#sort-select');
const catalogCount = document.querySelector('.catalog-count');
const emptyMessage = document.querySelector('.catalog-empty');

const catalogState = {
  query: '',
  category: 'all',
  sort: 'default'
};

// Поиск товаров по названию
function searchProducts(items, query) {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return items;
  }

  return items.filter(product =>
    product.title.toLowerCase().includes(normalizedQuery)
  );
}

// Фильтрация товаров по категории
function filterProductsByCategory(items, category) {
  if (category === 'all') {
    return items;
  }

  return items.filter(product => product.category === category);
}

// Сортировка товаров
function sortProducts(items, sortType) {
  const sortedItems = [...items];

  switch (sortType) {
    case 'price-asc':
      return sortedItems.sort((a, b) => a.price - b.price);

    case 'price-desc':
      return sortedItems.sort((a, b) => b.price - a.price);

    case 'title-asc':
      return sortedItems.sort((a, b) =>
        a.title.localeCompare(b.title, 'ru')
      );

    default:
      return sortedItems;
  }
}

// Подготовка товаров
function getPreparedProducts() {
  let result = [...products];

  result = searchProducts(result, catalogState.query);
  result = filterProductsByCategory(result, catalogState.category);
  result = sortProducts(result, catalogState.sort);

  return result;
}

// Форматирование цены
function formatPrice(price) {
  return new Intl.NumberFormat('ru-RU').format(price) + ' ₽';
}

// Создание карточки товара
function createProductCard(product) {
  const article = document.createElement('article');
  article.classList.add('product-card');
  article.dataset.productId = product.id;

  const image = document.createElement('img');
  image.classList.add('product-card__image');
  image.src = product.image;
  image.alt = product.title;
  image.loading = 'lazy';

  const title = document.createElement('h3');
  title.textContent = product.title;

  const description = document.createElement('p');
  description.textContent = product.description;

  const price = document.createElement('p');
  price.textContent = 'Цена: ' + formatPrice(product.price);

  const availability = document.createElement('p');
  availability.textContent = product.isAvailable
    ? 'В наличии'
    : 'Нет в наличии';

  const button = document.createElement('button');
  button.classList.add('product-card__button', 'button');
  button.type = 'button';
  button.dataset.action = 'add-to-cart';
  button.dataset.productId = product.id;
  button.textContent = 'В корзину';
  button.disabled = !product.isAvailable;

  article.append(
    image,
    title,
    description,
    price,
    availability,
    button
  );

  return article;
}

// Вывод товаров на страницу
function renderProducts(items) {
  productsContainer.replaceChildren();

  items.forEach(product => {
    const card = createProductCard(product);
    productsContainer.append(card);
  });

  catalogCount.textContent = `Найдено товаров: ${items.length}`;
  emptyMessage.hidden = items.length !== 0;
}

// Обновление каталога
function updateCatalog() {
  const preparedProducts = getPreparedProducts();
  renderProducts(preparedProducts);
}

// Поиск
searchInput.addEventListener('input', event => {
  catalogState.query = event.target.value;
  updateCatalog();
});

// Фильтр категории
categoryFilter.addEventListener('change', event => {
  catalogState.category = event.target.value;
  updateCatalog();
});

// Сортировка
sortSelect.addEventListener('change', event => {
  catalogState.sort = event.target.value;
  updateCatalog();
});

// Делегирование событий для кнопок
productsContainer.addEventListener('click', event => {
  const button = event.target.closest('[data-action="add-to-cart"]');

  if (!button) {
    return;
  }

  const productId = Number(button.dataset.productId);

  console.log('Выбран товар для корзины:', productId);
});

// Первоначальная загрузка каталога
if (typeof products !== 'undefined') {
  updateCatalog();
} else {
  console.error('Массив products не найден. Проверь подключение data.js');
}
