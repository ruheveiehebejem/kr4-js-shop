// Получаем модальное окно по id. 
const orderDialog = document.getElementById('order-dialog'); 

// Получаем все кнопки заказа в карточках товаров. 
const orderButtons = document.querySelectorAll('.product-card__button'); 

// Получаем кнопку закрытия модального окна. 
const closeDialogButton = document.getElementById('close-order-dialog'); 

// Получаем скрытое поле, в которое будет записан выбранный товар. 
const selectedProductInput = document.getElementById('selected-product'); 

// Перебираем все кнопки «Заказать». 
orderButtons.forEach((button) => { 
  button.addEventListener('click', () => { 

    // Получаем название товара из data-атрибута. 
    const productName = button.dataset.product; 

    // Записываем название товара в скрытое поле формы. 
    selectedProductInput.value = productName; 
    // Открываем модальное окно. 
    orderDialog.showModal(); 

  }); 
}); 

// Закрываем модальное окно по кнопке «Закрыть». 
closeDialogButton.addEventListener('click', () => { 
  orderDialog.close(); 
});

// Получаем форму заявки. 
const orderForm = document.getElementById('order-form'); 

// Получаем сообщение об успешной отправке. 
const successMessage = document.getElementById('success-message'); 

// Обрабатываем отправку формы. 
orderForm.addEventListener('submit', (event) => { 
  // Отменяем стандартную отправку формы, 
  // потому что backend пока не подключён. 
  event.preventDefault(); 

  // Сбрасываем предыдущие признаки ошибок. 
  const formElements = Array.from(orderForm.elements); 

  formElements.forEach((element) => { 
    if (element.willValidate) { 
      element.removeAttribute('aria-invalid'); 
    } 
  }); 

  // Проверяем встроенные HTML-ограничения формы. 
  if (!orderForm.checkValidity()) { 
    formElements.forEach((element) => { 
      if (element.willValidate && !element.checkValidity()) { 
        element.setAttribute('aria-invalid', 'true'); 
      } 
    }); 

    // Показываем стандартные сообщения браузера. 
    orderForm.reportValidity(); 
    return; 
  } 

  // Показываем сообщение об успешной отправке. 
  successMessage.hidden = false; 

  // Очищаем форму. 
  orderForm.reset(); 

  // Закрываем модальное окно. 
  orderDialog.close(); 

}); 


console.log('Практическая работа №16 подключена');

console.table(products);

// Получение названий товаров
function getProductTitles(products) {
  return products.map((product) => product.title);
}

// Получение товаров в наличии
function getAvailableProducts(products) {
  return products.filter((product) => product.isAvailable);
}

// Поиск товаров по названию
function searchProducts(products, query) {
  const normalizedQuery = query.trim().toLowerCase();

  if (normalizedQuery === '') {
    return products;
  }

  return products.filter((product) => {
    return product.title.toLowerCase().includes(normalizedQuery);
  });
}

// Фильтрация по категории
function filterProductsByCategory(products, category) {
  if (category === 'all') {
    return products;
  }

  return products.filter((product) => {
    return product.category === category;
  });
}

// Сортировка по цене
function sortProductsByPrice(products, direction = 'asc') {
  const productsCopy = [...products];

  if (direction === 'desc') {
    return productsCopy.sort((a, b) => b.price - a.price);
  }

  return productsCopy.sort((a, b) => a.price - b.price);
}

// Поиск товара по ID
function findProductById(products, id) {
  return products.find((product) => product.id === id);
}

// Расчёт общей стоимости
function calculateTotalPrice(products) {
  return products.reduce((sum, product) => {
    return sum + product.price;
  }, 0);
}

// Подсчёт товаров в наличии
function countAvailableProducts(products) {
  return products.filter((product) => product.isAvailable).length;
}

// Расчёт средней цены
function calculateAveragePrice(products) {
  if (products.length === 0) {
    return 0;
  }

  const totalPrice = calculateTotalPrice(products);

  return Math.round(totalPrice / products.length);
}

// Комбинирование поиска, фильтрации и сортировки
function getPreparedProducts(products, query, category, sortDirection) {
  let result = [...products];

  result = searchProducts(result, query);
  result = filterProductsByCategory(result, category);
  result = sortProductsByPrice(result, sortDirection);

  return result;
}

// Проверка функций в консоли
console.log('Названия товаров:', getProductTitles(products));

console.log('Товары в наличии:');
console.table(getAvailableProducts(products));

console.log('Результат поиска "самсунг":');
console.table(searchProducts(products, 'самсунг'));

console.log('Товары категории electronics:');
console.table(filterProductsByCategory(products, 'electronics'));

console.log('Сортировка по возрастанию цены:');
console.table(sortProductsByPrice(products, 'asc'));

console.log('Сортировка по убыванию цены:');
console.table(sortProductsByPrice(products, 'desc'));

const selectedProduct = findProductById(products, 3);

if (selectedProduct) {
  console.log('Найден товар:', selectedProduct.title);
} else {
  console.log('Товар не найден');
}

console.log('Общая стоимость товаров:', calculateTotalPrice(products));
console.log('Товаров в наличии:', countAvailableProducts(products));
console.log('Средняя цена:', calculateAveragePrice(products));

console.log('Результат комбинированного поиска:');
console.table(
  getPreparedProducts(products, 'самсунг', 'electronics', 'asc')
);

// Вывод краткой статистики на страницу
const messageElement = document.querySelector('.js-message');
const productOutputElement = document.querySelector('.product-output');

if (messageElement) {
  messageElement.textContent =
    'Массив товаров и функции обработки данных подключены.';
}

if (productOutputElement) {
  productOutputElement.textContent = [
    `Всего товаров: ${products.length}`,
    `Товаров в наличии: ${countAvailableProducts(products)}`,
    `Средняя цена: ${calculateAveragePrice(products)} руб.`,
    `Результатов поиска "самсунг": ${searchProducts(products, 'самсунг').length}`
  ].join('\n');
}
