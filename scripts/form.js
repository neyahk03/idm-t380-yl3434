const firstnameInput = document.getElementById("first-name");
const firstnameError = document.getElementById("firstname-error");
const firstnameIcon = document.getElementById("firstname-icon");
const form = document.getElementById("main");

const lastnameInput = document.getElementById("last-name");
const lastnameError = document.getElementById("lastname-error");
const lastnameIcon = document.getElementById("lastname-icon");

const emailInput = document.getElementById("email");
const emailError = document.getElementById("email-error");
const emailIcon = document.getElementById("email-icon");

const formStatus = document.getElementById("form-status");
const statusModal = document.getElementById("status-modal");
const closeButton = document.querySelector(".close-icon");

function setFieldState(inputEl, errorEl, iconEl, message) {
  const hasError = Boolean(message);
  errorEl.textContent = message;
  inputEl.setAttribute("aria-invalid", hasError ? "true" : "false");
  iconEl.classList.toggle("is-visible", hasError);
}

function clearFieldState(inputEl, errorEl, iconEl) {
  setFieldState(inputEl, errorEl, iconEl, "");
  inputEl.style.background = "";
  inputEl.style.border = "";
}

function setFormStatus(message, state = "") {
  formStatus.textContent = message;
  formStatus.dataset.state = state;
}

function showStatusModal() {
  statusModal.classList.add("open");
  closeButton.focus();
}

function hideStatusModal() {
  statusModal.classList.remove("open");
}

function isValidEmailFormat(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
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
    firstnameInput.style.background = "var(--danger-bg)";
    firstnameInput.style.border = "3px solid var(--danger-icon)";

    return false;
  }

  if (/\d/.test(value)) {
    setFieldState(
      firstnameInput,
      firstnameError,
      firstnameIcon,
      "First name cannot contain numbers"
    );
    firstnameInput.style.background = "var(--danger-bg)";
    firstnameInput.style.border = "3px solid var(--danger-icon)";
    return false;
  }

  clearFieldState(firstnameInput, firstnameError, firstnameIcon);
  return true;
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
    lastnameInput.style.background = "var(--danger-bg)";
    lastnameInput.style.border = "3px solid var(--danger-icon)";
    return false;
  }

  if (/\d/.test(value)) {
    setFieldState(
      lastnameInput,
      lastnameError,
      lastnameIcon,
      "Last name cannot contain numbers"
    );
    lastnameInput.style.background = "var(--danger-bg)";
    lastnameInput.style.border = "3px solid var(--danger-icon)";
    return false;
  }

  clearFieldState(lastnameInput, lastnameError, lastnameIcon);
  return true;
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
    emailInput.style.background = "var(--danger-bg)";
    emailInput.style.border = "3px solid var(--danger-icon)";
    return false;
  }

  if (!isValidEmailFormat(value)) {
    setFieldState(
      emailInput,
      emailError,
      emailIcon,
      "Email must be in format: name@example.com"
    );
    emailInput.style.background = "var(--danger-bg)";
    emailInput.style.border = "3px solid var(--danger-icon)";
    return false;
  }

  clearFieldState(emailInput, emailError, emailIcon);
  return true;
}

function validateForm(showRequired = false) {
  const isFirstNameValid = validateFirstName(showRequired);
  const isLastNameValid = validateLastName(showRequired);
  const isEmailValid = validateEmail(showRequired);
  return isFirstNameValid && isLastNameValid && isEmailValid;
}

async function handleSubmit(event) {
  event.preventDefault();
  setFormStatus("", "");
  const firstName = firstnameInput.value.trim();

  if (!validateForm(true)) {
    setFormStatus("*Please fix the highlighted fields and submit again.", "error");
    showStatusModal();

    if (firstnameInput.getAttribute("aria-invalid") === "true") {
      firstnameInput.focus();
      return;
    }
    if (lastnameInput.getAttribute("aria-invalid") === "true") {
      lastnameInput.focus();
      return;
    }
    if (emailInput.getAttribute("aria-invalid") === "true") {
      emailInput.focus();
    }
    return;
  }

  const action = form.getAttribute("action")?.trim();
  if (!action || action.includes("your_form_id")) {
    setFormStatus(
      "Add your real form endpoint in the form action first.",
      "error"
    );
    showStatusModal();
    return;
  }


  const submitButton = form.querySelector('button[type="submit"]');
  const originalButtonLabel = submitButton.textContent;
  submitButton.disabled = true;
  submitButton.textContent = "Sending...";

  try {
    const response = await fetch(action, {
      method: "POST",
      body: new FormData(form),
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Failed to submit");
    }

    form.reset();
    setFormStatus(
      `Hi ${firstName}, thank you for reaching out. I'll get back to you shortly.`,
      "success"
    );
    showStatusModal();
  } catch (error) {
    setFormStatus(
      "Could not send your message right now. Please try again later.",
      "error"
    );
    showStatusModal();
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = originalButtonLabel;
  }
}

closeButton.addEventListener("click", hideStatusModal);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    hideStatusModal();
  }

  if (event.key === "Tab" && statusModal.classList.contains("open")) {
    event.preventDefault();
    closeButton.focus();
  }
});



firstnameInput.addEventListener("blur", () => validateFirstName(true));
lastnameInput.addEventListener("blur", () => validateLastName(true));
emailInput.addEventListener("blur", () => validateEmail(true));
form.addEventListener("submit", handleSubmit);

form.addEventListener("reset", () => {
  clearFieldState(firstnameInput, firstnameError, firstnameIcon);
  clearFieldState(lastnameInput, lastnameError, lastnameIcon);
  clearFieldState(emailInput, emailError, emailIcon);
  setFormStatus("", "");
  hideStatusModal();
});
