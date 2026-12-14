const form = document.getElementById('registrationForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmInput = document.getElementById('confirmPassword');
const termsInput = document.getElementById('terms');
const clearButton = document.getElementById('clearButton');
const toggleButton = document.getElementById('togglePassword');
const successMessage = document.getElementById('successMessage');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Кожна функція повертає текст помилки або порожній рядок, якщо все правильно
const validators = {
  name(value) {
    if (value.trim() === '') return "Введіть ім'я";
    if (value.trim().length < 2) return "Ім'я має містити щонайменше 2 символи";
    return '';
  },
  email(value) {
    if (value.trim() === '') return 'Введіть email';
    if (!EMAIL_PATTERN.test(value.trim())) return 'Некоректний email (приклад: user@mail.com)';
    return '';
  },
  password(value) {
    if (value === '') return 'Введіть пароль';
    if (value.length < 6) return 'Пароль має містити щонайменше 6 символів';
    return '';
  },
  confirmPassword(value) {
    if (value === '') return 'Повторіть пароль';
    if (value !== passwordInput.value) return 'Паролі не збігаються';
    return '';
  },
  terms(checked) {
    return checked ? '' : 'Потрібно погодитися з умовами';
  },
};

const requiredFields = [nameInput, emailInput, passwordInput, confirmInput, termsInput];

// Перевіряє одне поле, підсвічує його та показує повідомлення
function validateField(field) {
  const value = field.type === 'checkbox' ? field.checked : field.value;
  const message = validators[field.id](value);
  const isValid = message === '';

  field.classList.toggle('valid', isValid);
  field.classList.toggle('invalid', !isValid);
  field.setAttribute('aria-invalid', String(!isValid));
  document.getElementById(`${field.id}Error`).textContent = message;

  return isValid;
}

requiredFields.forEach((field) => {
  // Подія input: перевірка під час введення
  field.addEventListener('input', () => {
    validateField(field);

    // Якщо змінили пароль, треба заново перевірити і його підтвердження
    if (field === passwordInput && confirmInput.value !== '') {
      validateField(confirmInput);
    }
  });

  // Подія blur: перевірка після втрати фокуса
  field.addEventListener('blur', () => validateField(field));
});

// Будь-яка зміна у формі ховає повідомлення про успіх
form.addEventListener('input', () => {
  successMessage.hidden = true;
});

// Подія submit: перевірка всіх обов'язкових полів
form.addEventListener('submit', (event) => {
  // Дані на сервер не надсилаються, тому стандартну відправку блокуємо завжди
  event.preventDefault();

  // map перевіряє всі поля, навіть якщо перше вже з помилкою
  const results = requiredFields.map(validateField);
  const firstInvalid = requiredFields[results.indexOf(false)];

  successMessage.hidden = Boolean(firstInvalid);
  if (firstInvalid) firstInvalid.focus();
});

function setPasswordVisibility(visible) {
  const type = visible ? 'text' : 'password';
  passwordInput.type = type;
  confirmInput.type = type;
  toggleButton.textContent = visible ? 'Сховати пароль' : 'Показати пароль';
}

// Подія click: показати або сховати пароль
toggleButton.addEventListener('click', () => {
  setPasswordVisibility(passwordInput.type === 'password');
});

// Подія click: очистити форму, підсвічування та помилки
clearButton.addEventListener('click', () => {
  form.reset();
  requiredFields.forEach((field) => {
    field.classList.remove('valid', 'invalid');
    field.removeAttribute('aria-invalid');
    document.getElementById(`${field.id}Error`).textContent = '';
  });
  setPasswordVisibility(false);
  successMessage.hidden = true;
});
