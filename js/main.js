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


console.log('JavaScript подключён');

console.table(product);

// Функция форматирования цены
function formatPrice(price) {
  return `${price} руб.`;
}

// Функция расчёта размера скидки
function calculateDiscount(price, discountPercent) {
  return price * discountPercent / 100;
}

// Функция расчёта итоговой цены
function calculateFinalPrice(price, discountPercent) {
  const discountValue = calculateDiscount(price, discountPercent);
  return price - discountValue;
}

// Функция определения статуса товара
function getProductStatus(product) {
  if (product.isAvailable) {
    return 'В наличии';
  }

  return 'Нет в наличии';
}

// Функция создания краткого описания товара
function createProductSummary(product) {
  const finalPrice = calculateFinalPrice(
    product.price,
    product.discountPercent
  );

  const status = getProductStatus(product);

  return `${product.title}: ${formatPrice(finalPrice)}. Статус: ${status}.`;
}

// Получаем результаты функций
const discountValue = calculateDiscount(
  product.price,
  product.discountPercent
);

const finalPrice = calculateFinalPrice(
  product.price,
  product.discountPercent
);

const productSummary = createProductSummary(product);

// Проверяем результаты в консоли
console.log('Название товара:', product.title);
console.log('Обычная цена:', formatPrice(product.price));
console.log('Размер скидки:', formatPrice(discountValue));
console.log('Итоговая цена:', formatPrice(finalPrice));
console.log('Статус товара:', getProductStatus(product));
console.log('Описание товара:', productSummary);

// Получаем элементы HTML
const messageElement = document.querySelector('.js-message');
const productOutputElement = document.querySelector('.product-output');

// Выводим сообщение на страницу
if (messageElement) {
  messageElement.textContent = 'JavaScript подключён корректно.';
}

// Выводим описание товара на страницу
if (productOutputElement) {
  productOutputElement.textContent = productSummary;
}
