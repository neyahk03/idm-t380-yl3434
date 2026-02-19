const firstnameInput = document.getElementById("first-name");
const firstnameError = document.getElementById("firstname-error");
const firstnameIcon = document.getElementById("firstname-icon");

const lastnameInput = document.getElementById("last-name");
const lastnameError = document.getElementById("lastname-error");
const lastnameIcon = document.getElementById("lastname-icon");

const emailInput = document.getElementById("email");
const emailError = document.getElementById("email-error");
const emailIcon = document.getElementById("email-icon");

function setFieldState(inputEl, errorEl, iconEl, message) {
  const hasError = Boolean(message);
  errorEl.textContent = message;
  inputEl.setAttribute("aria-invalid", hasError ? "true" : "false");
  iconEl.classList.toggle("is-visible", hasError);
}

function validateFirstName(showRequired = false) {
  const value = firstnameInput.value.trim();

  if (value.length === 0) {
    setFieldState(
      firstnameInput,
      firstnameError,
      firstnameIcon,
      showRequired ? "First name is required" : ""
    );
    return;
  }

  if (/\d/.test(value)) {
    setFieldState(
      firstnameInput,
      firstnameError,
      firstnameIcon,
      "First name cannot contain numbers"
    );
    return;
  }

  setFieldState(firstnameInput, firstnameError, firstnameIcon, "");
}

function validateLastName(showRequired = false) {
  const value = lastnameInput.value.trim();

  if (value.length === 0) {
    setFieldState(
      lastnameInput,
      lastnameError,
      lastnameIcon,
      showRequired ? "Last name is required" : ""
    );
    return;
  }

  if (/\d/.test(value)) {
    setFieldState(
      lastnameInput,
      lastnameError,
      lastnameIcon,
      "Last name cannot contain numbers"
    );
    return;
  }

  setFieldState(lastnameInput, lastnameError, lastnameIcon, "");
}

function validateEmail(showRequired = false) {
  const value = emailInput.value.trim();

  if (value.length === 0) {
    setFieldState(
      emailInput,
      emailError,
      emailIcon,
      showRequired ? "Email is required" : ""
    );
    return;
  }

  if (!emailInput.validity.valid) {
    setFieldState(
      emailInput,
      emailError,
      emailIcon,
      "Please enter a valid email address."
    );
    return;
  }

  setFieldState(emailInput, emailError, emailIcon, "");
}

firstnameInput.addEventListener("blur", () => validateFirstName(true));
lastnameInput.addEventListener("blur", () => validateLastName(true));
emailInput.addEventListener("blur", () => validateEmail(true));
