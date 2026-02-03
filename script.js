const form = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const togglePassword = document.getElementById("togglePassword");

const showError = (element, message) => {
  element.textContent = message;
};

const clearError = (element) => {
  element.textContent = "";
};

togglePassword.addEventListener("click", () => {
  const isPassword = passwordInput.type === "password";
  passwordInput.type = isPassword ? "text" : "password";
  togglePassword.textContent = isPassword ? "Hide" : "Show";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  let isValid = true;

  if (!emailInput.value.trim()) {
    showError(emailError, "Please enter your email.");
    isValid = false;
  } else if (!emailInput.checkValidity()) {
    showError(emailError, "Please enter a valid email address.");
    isValid = false;
  } else {
    clearError(emailError);
  }

  if (!passwordInput.value.trim()) {
    showError(passwordError, "Please enter your password.");
    isValid = false;
  } else if (passwordInput.value.length < 6) {
    showError(passwordError, "Password must be at least 6 characters.");
    isValid = false;
  } else {
    clearError(passwordError);
  }

  if (isValid) {
    form.reset();
    togglePassword.textContent = "Show";
    passwordInput.type = "password";
    alert("Signed in successfully!");
  }
});
