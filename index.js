const form = document.querySelector("#form");

const state = {
  firstName: "",
  lastName: "",
  email: "",
  queryType: "",
  message: "",
  consent: false,
};

//сообщение после отправки формы
function showSuccessMessage() {
  const message = document.querySelector(".success-message");
  message.classList.add("success-message_active");

  setTimeout(() => {
    message.classList.remove("success-message_active");
  }, 3000);
}

//очистка формы
function clearForm() {
  form.reset();

  state.firstName = "";
  state.lastName = "";
  state.email = "";
  state.message = "";
  state.queryType = "";
  state.consent = false;
}

//показывает сообщение об ошибке и подсвечивает рамку красным (текстовые поля)
function textInputShowError(id, message) {
  const input = document.getElementById(id);
  const error = document.querySelector(`.${id}-error`);

  input.classList.add("input__error");
  error.textContent = message;
  error.classList.add("form__input-error_active");
}

//скрывает сообщение об ошибке и убирает красную рамку (текстовые поля)
function textInputHideError(id) {
  const input = document.getElementById(id);
  const error = document.querySelector(`.${id}-error`);

  input.classList.remove("input__error");
  error.textContent = "";
  error.classList.remove("form__input-error_active");
}

//показывает сообщение об ошибке для радио-кнопок
function radioInputShowError() {
  const error = document.querySelector(".query-type-error");
  error.textContent = "Please select a query type";
  error.classList.add("form__input-error_active");
}

//скрывает сообщение об ошибке для радио-кнопок
function radioInputHideError() {
  const error = document.querySelector(".query-type-error");
  error.textContent = "";
  error.classList.remove("form__input-error_active");
}

//показывает сообщение об ошибке для чекбокса
function checkboxInputShowError() {
  const error = document.querySelector(".checkbox-error");
  error.textContent = "To submit this form, please consent to being contacted";
  error.classList.add("form__input-error_active");
}

//скрывает сообщение об ошибке для чекбокса
function checkboxInputHideError() {
  const error = document.querySelector(".checkbox-error");
  error.textContent = "";
  error.classList.remove("form__input-error_active");
}

//проверка на спецсимволы
function hasSpecialChars(value) {
  const pattern = /[@#$%&*()_+=]/;
  return pattern.test(value);
}

//валидация полей
function validateTextField(id, value) {
  //проверка на пустое поле
  if (!value) {
    textInputShowError(id, "This field is required");
    return false;
  }

  //проверка на кол-во знаков
  if (value.length < 5 || value.length > 30) {
    textInputShowError(id, "Must be 5–30 characters");
    return false;
  }

  //проверка на спецсимволы везде, кроме email
  if (id !== "email" && hasSpecialChars(value)) {
    textInputShowError(id, "No special characters allowed");
    return false;
  }

  //проверка на корректный email
  if (id === "email") {
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    if (!valid) {
      textInputShowError(id, "Please enter a valid email address");
      return false;
    }
  }

  textInputHideError(id);
  return true;
}

//обработчик изменений в форме
form.addEventListener("change", (event) => {
  const el = event.target;

  if (el.type === "radio") {
    state.queryType = el.value === "general" ? 1 : 2;
    radioInputHideError();
  } else if (el.type === "checkbox") {
    state.consent = el.checked;

    if (el.checked) {
      checkboxInputHideError();
    }
  } else {
    state[el.id] = el.value;
    validateTextField(el.id, el.value);
  }
});

//отправка формы
form.addEventListener("submit", (event) => {
  event.preventDefault();

  let isValid = true;

  const textFields = document.querySelectorAll(".text-input");
  const arrIdTextFields = Array.from(textFields).map((el) => el.id);

  //текстовые поля
  arrIdTextFields.forEach((id) => {
    if (!validateTextField(id, state[id])) {
      isValid = false;
    }
  });

  //радио
  if (!state.queryType) {
    radioInputShowError();
    isValid = false;
  }

  //чекбокс
  if (!state.consent) {
    checkboxInputShowError();
    isValid = false;
  }

  if (isValid) {
    console.log({ ...state });
    
    showSuccessMessage();

    clearForm();
  }
});
