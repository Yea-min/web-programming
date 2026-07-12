const form = document.getElementById("registrationForm");
const successMessage = document.getElementById("formSuccess");

const getField = (fieldName) => document.querySelector(`[name="${fieldName}"]`);
const getErrorElement = (fieldName) => document.querySelector(`[data-error-for="${fieldName}"]`);
const getGroup = (fieldName) => document.querySelector(`.form-group [name="${fieldName}"]`)?.closest(".form-group");

const showError = (fieldName, message) => {
  const field = getField(fieldName);
  const errorElement = getErrorElement(fieldName);
  const group = field?.closest(".form-group");

  if (group) {
    group.classList.add("invalid");
  }

  if (errorElement) {
    errorElement.textContent = message;
  }
};

const clearError = (fieldName) => {
  const field = getField(fieldName);
  const errorElement = getErrorElement(fieldName);
  const group = field?.closest(".form-group");

  if (group) {
    group.classList.remove("invalid");
  }

  if (errorElement) {
    errorElement.textContent = "";
  }
};

const validateFullName = () => {
  const value = getField("fullName").value.trim();
  if (!value) {
    showError("fullName", "Full name is required.");
    return false;
  }
  if (!/^[A-Za-z ]+$/.test(value)) {
    showError("fullName", "Full name must contain only letters and spaces.");
    return false;
  }
  clearError("fullName");
  return true;
};

const validateEmail = () => {
  const value = getField("email").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!value) {
    showError("email", "Email is required.");
    return false;
  }
  if (!emailPattern.test(value)) {
    showError("email", "Enter a valid email address.");
    return false;
  }
  clearError("email");
  return true;
};

const validatePassword = () => {
  const value = getField("password").value;
  const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;
  if (!value) {
    showError("password", "Password is required.");
    return false;
  }
  if (!passwordPattern.test(value)) {
    showError("password", "Use 8+ chars with uppercase, lowercase, number, and special character.");
    return false;
  }
  clearError("password");
  return true;
};

const validateConfirmPassword = () => {
  const password = getField("password").value;
  const confirm = getField("confirmPassword").value;
  if (!confirm) {
    showError("confirmPassword", "Please confirm your password.");
    return false;
  }
  if (confirm !== password) {
    showError("confirmPassword", "Passwords do not match.");
    return false;
  }
  clearError("confirmPassword");
  return true;
};

const validateAge = () => {
  const value = Number(getField("age").value);
  if (!getField("age").value) {
    showError("age", "Age is required.");
    return false;
  }
  if (!Number.isInteger(value) || value < 18 || value > 60) {
    showError("age", "Age must be between 18 and 60.");
    return false;
  }
  clearError("age");
  return true;
};

const validatePhone = () => {
  const value = getField("phone").value.trim();
  if (!value) {
    showError("phone", "Phone number is required.");
    return false;
  }
  if (!/^\d{11}$/.test(value)) {
    showError("phone", "Phone number must contain exactly 11 digits.");
    return false;
  }
  clearError("phone");
  return true;
};

const validateGender = () => {
  const selected = document.querySelector('input[name="gender"]:checked');
  if (!selected) {
    showError("gender", "Please select a gender.");
    return false;
  }
  clearError("gender");
  return true;
};

const validateTerms = () => {
  const terms = getField("terms");
  if (!terms.checked) {
    showError("terms", "You must accept the terms and conditions.");
    return false;
  }
  clearError("terms");
  return true;
};

const validateForm = () => {
  const isValid = [
    validateFullName(),
    validateEmail(),
    validatePassword(),
    validateConfirmPassword(),
    validateAge(),
    validatePhone(),
    validateGender(),
    validateTerms(),
  ].every(Boolean);

  return isValid;
};

["fullName", "email", "password", "confirmPassword", "age", "phone"].forEach((fieldName) => {
  getField(fieldName)?.addEventListener("input", () => {
    if (fieldName === "password") {
      validatePassword();
      validateConfirmPassword();
    } else if (fieldName === "confirmPassword") {
      validateConfirmPassword();
    } else {
      eval(`validate${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)}()`);
    }
  });
});

getField("phone")?.addEventListener("input", () => {
  if (getField("phone").value.length > 10) {
    getField("phone").value = getField("phone").value.slice(0, 10);
  }
});

document.querySelectorAll('input[name="gender"]').forEach((radio) => {
  radio.addEventListener("change", validateGender);
});

getField("terms")?.addEventListener("change", validateTerms);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  successMessage.textContent = "";

  if (validateForm()) {
    successMessage.textContent = "Registration successful!";
    form.reset();
  }
});
