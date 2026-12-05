
document.addEventListener('DOMContentLoaded', () => {
  const orderForm = document.querySelector('#order-form');

  if (!orderForm) {
    return;
  }

  const nameInput = orderForm.elements.namedItem('name');
  const emailInput = orderForm.elements.namedItem('email');
  const phoneInput = orderForm.elements.namedItem('phone');
  const topicInput = orderForm.elements.namedItem('topic');
  const agreementInput = orderForm.elements.namedItem('agreement');

  const formMessage = document.createElement('p');
  formMessage.classList.add('form-message');
  formMessage.setAttribute('aria-live', 'polite');
  orderForm.append(formMessage);

  function showError(input, message) {
    const errorId = `${input.id}-error`;
    let error = document.getElementById(errorId);

    if (!error) {
      error = document.createElement('p');
      error.id = errorId;
      error.classList.add('form-error');
      input.insertAdjacentElement('afterend', error);
    }

    error.textContent = message;
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', errorId);

    return false;
  }

  function clearError(input) {
    const errorId = `${input.id}-error`;
    const error = document.getElementById(errorId);

    if (error) {
      error.textContent = '';
    }

    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
  }

  function validateName() {
    if (nameInput.value.trim().length < 2) {
      return showError(nameInput, 'Имя должно содержать минимум 2 символа.');
    }

    clearError(nameInput);
    return true;
  }

  function validateEmail() {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!pattern.test(emailInput.value.trim())) {
      return showError(emailInput, 'Введите корректный email.');
    }

    clearError(emailInput);
    return true;
  }

  function validatePhone() {
    const phone = phoneInput.value.replace(/\D/g, '');

    if (!/^[78]\d{10}$/.test(phone)) {
      return showError(phoneInput, 'Введите телефон из 11 цифр, начинающийся с 7 или 8.');
    }

    clearError(phoneInput);
    return true;
  }

  function validateTopic() {
    if (!topicInput.value) {
      return showError(topicInput, 'Выберите тему заявки.');
    }

    clearError(topicInput);
    return true;
  }

  function validateAgreement() {
    if (!agreementInput.checked) {
      return showError(agreementInput, 'Необходимо согласиться на обработку данных.');
    }

    clearError(agreementInput);
    return true;
  }

  nameInput.addEventListener('input', validateName);
  emailInput.addEventListener('input', validateEmail);
  phoneInput.addEventListener('input', validatePhone);
  topicInput.addEventListener('change', validateTopic);
  agreementInput.addEventListener('change', validateAgreement);

  orderForm.addEventListener('submit', event => {
    event.preventDefault();

    const isValid =
      validateName() &&
      validateEmail() &&
      validatePhone() &&
      validateTopic() &&
      validateAgreement();

    if (!isValid) {
      formMessage.textContent = 'Проверьте правильность заполнения формы.';
      return;
    }

    formMessage.textContent =
      'Форма прошла учебную проверку. Данные не отправлены.';
  });

  orderForm.addEventListener('reset', () => {
    setTimeout(() => {
      [nameInput, emailInput, phoneInput, topicInput, agreementInput]
        .forEach(clearError);

      formMessage.textContent = '';
    }, 0);
  });
});
