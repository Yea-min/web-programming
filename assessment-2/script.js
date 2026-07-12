const form = document.getElementById('registrationForm');
const successMessage = document.getElementById('successMessage');

const clearError = (fieldName) => {
  const errorElement = document.querySelector(`[data-error-for="${fieldName}"]`);
  if (errorElement) {
    errorElement.textContent = '';
  }
};

const setError = (fieldName, message) => {
  const errorElement = document.querySelector(`[data-error-for="${fieldName}"]`);
  if (errorElement) {
    errorElement.textContent = message;
  }
};

const validateName = () => {
  const name = document.getElementById('fullName').value.trim();
  if (!name) {
    setError('fullName', 'Full Name is required.');
    return false;
  }
  if (!/^[A-Za-z ]+$/.test(name)) {
    setError('fullName', 'Full Name must contain only letters and spaces.');
    return false;
  }
  clearError('fullName');
  return true;
};

const validateEmail = () => {
  const email = document.getElementById('email').value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) {
    setError('email', 'Email Address is required.');
    return false;
  }
  if (!emailPattern.test(email)) {
    setError('email', 'Enter a valid email address.');
    return false;
  }
  clearError('email');
  return true;
};

const validatePassword = () => {
  const password = document.getElementById('password').value;
  const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/;
  if (!password) {
    setError('password', 'Password is required.');
    return false;
  }
  if (!passwordPattern.test(password)) {
    setError('password', 'Password must be at least 8 characters and include upper, lower, number, and special character.');
    return false;
  }
  clearError('password');
  return true;
};

const validateConfirmPassword = () => {
  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirmPassword').value;
  if (!confirmPassword) {
    setError('confirmPassword', 'Confirm Password is required.');
    return false;
  }
  if (confirmPassword !== password) {
    setError('confirmPassword', 'Passwords do not match.');
    return false;
  }
  clearError('confirmPassword');
  return true;
};

const validateAge = () => {
  const ageValue = document.getElementById('age').value;
  const age = Number(ageValue);
  if (!ageValue) {
    setError('age', 'Age is required.');
    return false;
  }
  if (!Number.isInteger(age) || age < 18 || age > 60) {
    setError('age', 'Age must be between 18 and 60.');
    return false;
  }
  clearError('age');
  return true;
};

const validatePhone = () => {
  const phone = document.getElementById('phone').value.trim();
  if (!phone) {
    setError('phone', 'Phone Number is required.');
    return false;
  }
  if (!/^\d{10}$/.test(phone)) {
    setError('phone', 'Phone Number must contain exactly 10 digits.');
    return false;
  }
  clearError('phone');
  return true;
};

const validateGender = () => {
  const genderSelected = document.querySelector('input[name="gender"]:checked');
  if (!genderSelected) {
    setError('gender', 'Please select a gender.');
    return false;
  }
  clearError('gender');
  return true;
};

const validateTerms = () => {
  const accepted = document.getElementById('terms').checked;
  if (!accepted) {
    setError('terms', 'You must accept the Terms and Conditions.');
    return false;
  }
  clearError('terms');
  return true;
};

const validateForm = () => {
  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isPasswordValid = validatePassword();
  const isConfirmPasswordValid = validateConfirmPassword();
  const isAgeValid = validateAge();
  const isPhoneValid = validatePhone();
  const isGenderValid = validateGender();
  const isTermsValid = validateTerms();

  return (
    isNameValid &&
    isEmailValid &&
    isPasswordValid &&
    isConfirmPasswordValid &&
    isAgeValid &&
    isPhoneValid &&
    isGenderValid &&
    isTermsValid
  );
};

['fullName', 'email', 'password', 'confirmPassword', 'age', 'phone'].forEach((fieldId) => {
  document.getElementById(fieldId).addEventListener('input', () => {
    if (fieldId === 'fullName') validateName();
    if (fieldId === 'email') validateEmail();
    if (fieldId === 'password') {
      validatePassword();
      validateConfirmPassword();
    }
    if (fieldId === 'confirmPassword') validateConfirmPassword();
    if (fieldId === 'age') validateAge();
    if (fieldId === 'phone') validatePhone();
  });
});

document.querySelectorAll('input[name="gender"]').forEach((radio) => {
  radio.addEventListener('change', validateGender);
});

document.getElementById('terms').addEventListener('change', validateTerms);

form.addEventListener('submit', (event) => {
  const isValid = validateForm();
  if (!isValid) {
    event.preventDefault();
    successMessage.textContent = '';
    return;
  }

  successMessage.textContent = 'Registration successful!';
});
