const firstnameInput = document.getElementById("first-name");
const firstnameError = document.getElementById("firstname-error");

const lastnameInput = document.getElementById("last-name");
const lastnameError = document.getElementById("lastname-error");

const emailInput = document.getElementById("email");
const emailError = document.getElementById("email-error");

function validateFirstName(showRequired = false) {
  const value = firstnameInput.value.trim();

  if (value.length === 0) {
    firstnameError.textContent = showRequired ? "First name is required" : "";
    firstnameInput.setAttribute("aria-invalid", showRequired ? "true" : "false");
    firstnameInput.style.background= "var(--error-light)";
    firstnameInput.style.border= "1px solid var(--error-mid)";
    return;
  }

  if (/\d/.test(value)) {
    firstnameError.textContent = "First name cannot contain numbers";
    firstnameInput.setAttribute("aria-invalid", "true");
    return;
  }

  firstnameError.textContent = "";
  firstnameInput.setAttribute("aria-invalid", "false");
}

function validateLastName(showRequired = false) {
  const value = lastnameInput.value.trim();

  if (value.length === 0) {
    lastnameError.textContent = showRequired ? "Last name is required" : "";
    lastnameInput.setAttribute("aria-invalid", showRequired ? "true" : "false");
    lastnameInput.style.background= "var(--error-light)";
    lastnameInput.style.border= "1px solid var(--error-mid)";
    return;
  }

  if (/\d/.test(value)) {
    lastnameError.textContent = "Last name cannot contain numbers";
    lastnameInput.setAttribute("aria-invalid", "true");
    return;
  }

  lastnameError.textContent = "";
  lastnameInput.setAttribute("aria-invalid", "false");
}

function validateEmail(showRequired = false) {
  const value = emailInput.value.trim();

  if (value.length === 0) {
    emailError.textContent = showRequired ? "Email is required" : "";
    emailInput.setAttribute("aria-invalid", showRequired ? "true" : "false");
    return;
  }

  if (!emailInput.validity.valid) {
    emailError.textContent = "Please enter a valid email address.";
    emailInput.setAttribute("aria-invalid", "true");
    return;
  }

  emailError.textContent = "";
  emailInput.setAttribute("aria-invalid", "false");
}


firstnameInput.addEventListener("blur", () => validateFirstName(true));

lastnameInput.addEventListener("blur", () => validateLastName(true));

emailInput.addEventListener("blur", () => validateEmail(true));
